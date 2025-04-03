"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Container, TextField, Button, Typography, Box } from "@mui/material";

const AddProduct = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post("https://api.escuelajs.co/api/v1/products/", form);
    router.push("/products");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Add Product</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField fullWidth label="Title" name="title" onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Price" name="price" type="number" onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Category" name="category" onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Image URL" name="image" onChange={handleChange} margin="normal" />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          Add Product
        </Button>
      </Box>
    </Container>
  );
};

export default AddProduct;
