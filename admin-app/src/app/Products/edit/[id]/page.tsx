"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { Container, TextField, Button, Typography, Box, CircularProgress } from "@mui/material";

const EditProduct = () => {
  const router = useRouter();
  const params = useParams();
  const id = String(params.id); // Ensure id is always a string

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      axios
        .get(`https://api.escuelajs.co/api/v1/products/${id}`)
        .then((response) => {
          setForm({
            title: response.data.title,
            price: response.data.price.toString(), // Ensure price is string for input field
            category: response.data.category.name || "", // Handle nested category
            image: response.data.images?.[0] || "", // Handle possible array
          });
          setLoading(false);
        })
        .catch((err) => {
          setError("Failed to load product details.");
          setLoading(false);
        });
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`https://api.escuelajs.co/api/v1/products/${id}`, {
        title: form.title,
        price: parseFloat(form.price), // Ensure price is a number before sending
        category: form.category,
        images: [form.image], // API expects an array of images
      });
      router.push("/Products"); // Redirect to correct path
    } catch (err) {
      setError("Failed to update product.");
    }
  };

  if (loading) return <CircularProgress sx={{ display: "block", margin: "20px auto" }} />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Edit Product</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField fullWidth label="Title" name="title" value={form.title} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Price" name="price" type="number" value={form.price} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Category" name="category" value={form.category} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Image URL" name="image" value={form.image} onChange={handleChange} margin="normal" />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          Update Product
        </Button>
      </Box>
    </Container>
  );
};

export default EditProduct;
