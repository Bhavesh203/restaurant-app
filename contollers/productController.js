const Product = require('../models/productModel');

const createProduct = async (req, res) => {
	try {
		console.log("BODY:", req.body);

		const { name, price, description, category, image, stock } = req.body;

		if (!name || !price || !description || !category || !image) {
			return res.status(400).json({ message: "All fields are required" });
		}

		const product = new Product({
			name,
			price,
			description,
			category,
			image,
			stock: stock ?? undefined
		});

		await product.save();
		res.status(201).json({ message: "Product created successfully", product });
	}
	catch (error) {
		console.error("Error creating product:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};


const updateProduct = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, price, description, category, image, stock } = req.body;
		
		const product = await Product.findByIdAndUpdate(id, {
			name,
			price,
			description,
			category,
			image,
			stock: stock ?? undefined
		}, { new: true });

		if (!product) {
			return res.status(404).json({ message: "Product not found" });
		}

		res.status(200).json({ message: "Product updated successfully", product });
	}
	catch (error) {
		console.error("Error updating product:", error);
		res.status(500).json({ message: "Internal server error" });
	}
}

const getProducts = async (req, res) => {
	try {
		const products = await Product.find();
		res.status(200).json(products);
	} catch (error) {
		console.error("Error fetching products:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

const getProductBYId = async (req, res) => {
	try {
		const { id } = req.params;
		const product = await Product.findById(id);
		if (!product) {
			return res.status(404).json({ message: "Product not found" });
		}
		res.status(200).json(product);
		console.log("Fetched product:", product);

	}
	catch (error) {
		console.error("Error fetching product:", error);
		res.status(500).json({ message: "Internal server error" });
	}
}

const deleteProduct = async (req, res) => {
	try {
		const { id } = req.params;
		const product = await Product.findByIdAndDelete(id);
		if (!product) {
			return res.status(404).json({ message: "Product not found" });
		}
		res.status(200).json({ message: "Product deleted successfully" });
	}
	catch (error) {
		console.error("Error deleting product:", error);
		res.status(500).json({ message: "Internal server error" });
	}
}

module.exports = {
	createProduct,
	getProducts,
	getProductBYId,
	deleteProduct,
	updateProduct
};
