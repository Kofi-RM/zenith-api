const mongoose= require("mongoose")

const {Scheme} = mongoose

const productSchema = {
    name: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0.01,
  },

  category: {
    type: String,
    required: true,
  },

  inStock: {
    type: Boolean,
    default: true,
  },

  tags: [
    {
      type: String,
    },
  ],

  createdAt: {
    type: Date,
    default: Date.now,
  },
};

// Compile schema into model
const Product = mongoose.model("Product", productSchema);

export default Product;
