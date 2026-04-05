import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Nama produk minimal 3 karakter"),
  price: z.number().min(0, "Harga tidak boleh negatif"),
  category: z.string().min(1, "Category wajib diisi"),
  description: z.string().optional(),
  stock: z.number().min(0, "Stock tidak boleh negatif").optional()
});

export const updateProductSchema = z.object({
  name: z.string().min(3, "Nama produk minimal 3 karakter").optional(),
  price: z.number().min(0, "Harga tidak boleh negatif").optional(),
  category: z.string().optional(),
  description: z.string().optional(),
  stock: z.number().min(0, "Stock tidak boleh negatif").optional()
});