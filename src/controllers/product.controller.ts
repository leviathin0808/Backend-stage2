import { Request, Response } from "express";
import prisma from "../config/prisma";
import supplierPermissions from "../config/supplier-permission";

export const createProduct = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }

        const { name, price, category, description, stock } = req.body;

        if (!category) {
            res.status(400).json({ message: "Category wajib diisi" });
            return;
        }

        if (req.user.role !== "admin") {
            const allowedCategories = supplierPermissions[req.user.id] || [];

            if (!allowedCategories.includes(category)) {
                res.status(403).json({
                    message: `Kamu tidak boleh menambahkan produk kategori ${category}`
                });
                return;
            }
        }

        const product = await prisma.product.create({
            data: {
                name,
                price,
                category,
                description,
                stock: stock ?? 0,
                userId: req.user.id
            }
        });

        res.status(201).json({
            message: "Produk berhasil ditambahkan",
            data: product
        });
    } catch (error: any) {
        res.status(500).json({
            message: "Gagal menambahkan produk",
            error: error.message
        });
    }
};

export const getProducts = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }

        let whereClause = {};

        if (req.user.role !== "admin") {
            const allowedCategories = supplierPermissions[req.user.id] || [];

            whereClause = {
                category: {
                    in: allowedCategories
                }
            };
        }

        const products = await prisma.product.findMany({
            where: whereClause,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        res.status(200).json({
            message: "Daftar produk berhasil diambil",
            data: products
        });
    } catch (error: any) {
        res.status(500).json({
            message: "Gagal mengambil data produk",
            error: error.message
        });
    }
};

export const updateProduct = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }

        const id = Number(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ message: "ID produk tidak valid" });
            return;
        }

        const { name, price, category, description, stock } = req.body;

        const existingProduct = await prisma.product.findUnique({
            where: { id }
        });

        if (!existingProduct) {
            res.status(404).json({ message: "Produk tidak ditemukan" });
            return;
        }

        if (req.user.role !== "admin") {
            const allowedCategories = supplierPermissions[req.user.id] || [];

            if (!allowedCategories.includes(existingProduct.category)) {
                res.status(403).json({
                    message: `Kamu tidak boleh mengedit produk kategori ${existingProduct.category}`
                });
                return;
            }

            if (category && !allowedCategories.includes(category)) {
                res.status(403).json({
                    message: `Kamu tidak boleh mengubah produk ke kategori ${category}`
                });
                return;
            }
        }

        const updatedProduct = await prisma.product.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(price !== undefined && { price }),
                ...(category !== undefined && { category }),
                ...(description !== undefined && { description }),
                ...(stock !== undefined && { stock })
            }
        });

        res.status(200).json({
            message: "Produk berhasil diupdate",
            data: updatedProduct
        });
    } catch (error: any) {
        res.status(500).json({
            message: "Gagal mengupdate produk",
            error: error.message
        });
    }
};

export const deleteProduct = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({ message: "Unauthorized" });
            return;
        }

        const id = Number(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ message: "ID produk tidak valid" });
            return;
        }

        const existingProduct = await prisma.product.findUnique({
            where: { id }
        });

        if (!existingProduct) {
            res.status(404).json({ message: "Produk tidak ditemukan" });
            return;
        }

        if (req.user.role !== "admin") {
            const allowedCategories = supplierPermissions[req.user.id] || [];

            if (!allowedCategories.includes(existingProduct.category)) {
                res.status(403).json({
                    message: `Kamu tidak boleh menghapus produk kategori ${existingProduct.category}`
                });
                return;
            }
        }

        await prisma.product.delete({
            where: { id }
        });

        res.status(200).json({
            message: "Produk berhasil dihapus"
        });
    } catch (error: any) {
        res.status(500).json({
            message: "Gagal menghapus produk",
            error: error.message
        });
    }
};