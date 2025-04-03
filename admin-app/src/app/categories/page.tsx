"use client";
import { useState, useEffect } from "react";
import { 
  Container, Typography, Button, Table, TableHead, 
  TableRow, TableCell, TableBody, IconButton 
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import CategoryDialog from "./CategoryDialog";

interface Category {
  id: number;
  name: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/categories");
      const data = await res.json();
  
      // Extract proper category properties
      setCategories(
        data.map((category: { id: number; name: string }) => ({
          id: category.id,
          name: category.name, // Correctly extracting name
        }))
      );
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };
  
  // Open Add/Edit Dialog
  const handleOpenDialog = (category?: Category) => {
    setSelectedCategory(category || null);
    setOpenDialog(true);
  };

  // Close Dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCategory(null);
  };

  // Handle Delete Category
  const handleDelete = async (id: number) => {
    setCategories(prev => prev.filter(category => category.id !== id));
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Categories</Typography>
      <Button variant="contained" onClick={() => handleOpenDialog()}>Add Category</Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell>{category.id}</TableCell>
              <TableCell>{category.name}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => handleOpenDialog(category)}>
                  <Edit />
                </IconButton>
                <IconButton color="secondary" onClick={() => handleDelete(category.id)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Category Dialog Component */}
      <CategoryDialog 
        open={openDialog} 
        onClose={handleCloseDialog} 
        category={selectedCategory} 
        setCategories={setCategories} 
      />
    </Container>
  );
}
