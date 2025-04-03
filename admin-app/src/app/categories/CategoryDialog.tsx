"use client";
import { useState } from "react";
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, IconButton 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface Category {
  id?: number;
  name: string;
}

interface CategoryDialogProps {
  open: boolean;
  onClose: () => void;
  category: Category | null;
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
}

export default function CategoryDialog({ open, onClose, category, setCategories }: CategoryDialogProps) {
  const [categoryName, setCategoryName] = useState(category?.name || "");

  // Handle Submit (Add or Edit)
  const handleSubmit = () => {
    if (!categoryName.trim()) return;

    if (category) {
      // Edit Category
      setCategories(prev => prev.map(cat => (cat.id === category.id ? { ...cat, name: categoryName } : cat)));
    } else {
      // Add New Category
      setCategories(prev => [...prev, { id: prev.length + 1, name: categoryName }]);
    }

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        {category ? "Edit Category" : "Add Category"}
        <IconButton onClick={onClose} style={{ position: "absolute", right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Category Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {category ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
