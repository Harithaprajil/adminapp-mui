"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  Container,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemText,


} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

interface Product {
  id: number;
  title: string;
  price: number;
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0); // Current page (zero-based index)
  const [rowsPerPage, setRowsPerPage] = useState(10); // Items per page
  const [totalProducts, setTotalProducts] = useState(0); // Total products count
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [openCategoryDialog, setOpenCategoryDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [editCategoryId, setEditCategoryId] = useState<number | null>(null);



  useEffect(() => {
    fetchProducts();
  }, [page, rowsPerPage]); // Refetch data when pagination changes

  const fetchProducts = async () => {
    const offset = page * rowsPerPage;
    try {
      const response = await axios.get(`https://api.escuelajs.co/api/v1/products?limit=${rowsPerPage}&offset=${offset}`);
      setProducts(response.data);
      // Fakestore API does not provide a total count directly, so set a high number or use a workaround
      if(response.data.length < rowsPerPage) {
        setTotalProducts(page * rowsPerPage);
      } else {
        setTotalProducts(100); // Assuming 100 total products for now
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
    fetchProducts(); // Refresh product list
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page
  };
    // Fetch categories
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://api.escuelajs.co/api/v1/categories");
        setCategories(res.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };
  
    // Open Category Dialog
    const handleOpenCategoryDialog = () => {
      fetchCategories();
      setOpenCategoryDialog(true);
    };
  
    // Close Category Dialog
    const handleCloseCategoryDialog = () => {
      setOpenCategoryDialog(false);
      setCategoryName("");
      setEditCategoryId(null);
    };
  
    // Handle Add/Edit Category
    const handleSubmitCategory = async () => {
      if (!categoryName.trim()) return;
  
      if (editCategoryId !== null) {
        setCategories((prev) =>
          prev.map((cat) => (cat.id === editCategoryId ? { ...cat, name: categoryName } : cat))
        );
      } else {
        setCategories((prev) => [...prev, { id: prev.length + 1, name: categoryName }]);
      }
  
      handleCloseCategoryDialog();
    };
  
    // Handle Delete Category
    const handleDeleteCategory = async (id: number) => {
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
    };
  

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      <Button variant="contained" color="primary" onClick={() => router.push("/Products/add")}>
        Add Product
      </Button>
      <Button variant="contained" color="secondary" onClick={handleOpenCategoryDialog} style={{ marginLeft: "10px" }}>
        Manage Categories
      </Button>


      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>${product.price}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => router.push(`/Products/edit/${product.id}`)}>
                  <Edit />
                </IconButton>
                <IconButton color="secondary" onClick={() => handleDelete(product.id)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination Component */}
      <TablePagination
        component="div"
        count={totalProducts}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      
      {/* Category Management Dialog */}
      <Dialog open={openCategoryDialog} onClose={handleCloseCategoryDialog} fullWidth maxWidth="sm">
        <DialogTitle>Manage Categories</DialogTitle>
        <DialogContent>
          {loading ? (
            <CircularProgress />
          ) : (
            <List>
              {categories.map((category) => (
                <ListItem key={category.id} secondaryAction={
                  <>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setEditCategoryId(category.id);
                        setCategoryName(category.name);
                      }}>
                      <Edit />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDeleteCategory(category.id)}>
                      <Delete />
                    </IconButton>
                  </>
                }>
                  <ListItemText primary={category.name} />
                </ListItem>
              ))}
            </List>
          )}
          <TextField
            fullWidth
            label="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCategoryDialog}>Cancel</Button>
          <Button onClick={handleSubmitCategory} variant="contained">
            {editCategoryId !== null ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default ProductsPage;
