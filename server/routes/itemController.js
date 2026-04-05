const Item = require("../models/ItemSchema");

const fetchItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ date: -1 });
        res.json({ gotItem: items });
    } catch (error) {
        console.error("Error during fetchItems:", error);
        res.status(500).json({ message: "Error fetching items" });
    }
}

const fetchUserSpecificItems = async (req, res) => {
    try {
        const userId = req.params.id;
        if (!userId) {
            return res.status(400).json({ message: "User ID is required" });
        }

        const items = await Item.find({ user: userId }).sort({ date: -1 });
        res.json({ gotItems: items });
    } catch (error) {
        console.error("Error during fetchUserSpecificItems:", error);
        res.status(500).json({ message: "Error fetching user items" });
    }
}

const fetchItem = async (req, res) => {
    try {
        const itemId = req.params.id;
        if (!itemId) {
            return res.status(400).json({ message: "Item ID is required" });
        }

        const item = await Item.findById(itemId);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.json({ gotItem: item });
    } catch (error) {
        console.error("Error during fetchItem:", error);
        res.status(500).json({ message: "Error fetching item" });
    }
}

const createItem = async (req, res) => {
    try {
        const { itemname, itemdescription, concerntype, images } = req.body;
        const userId = req.params.id;

        if (!userId) {
            return res.status(400).json({ message: "User ID is required" });
        }

        if (!itemname || !itemdescription) {
            return res.status(400).json({ message: "Item name and description are required" });
        }

        if (images && images.length > 5) {
            return res.status(400).json({ message: "Maximum 5 images allowed" });
        }

        const item = await Item.create({
            itemname,
            itemdescription,
            concerntype,
            images: images || [],
            user: userId
        });

        res.status(201).json({ item });
    } catch (error) {
        console.error("Error during createItem:", error);
        res.status(500).json({ message: "Error creating item" });
    }
};

const updateItem = async (req, res) => {
    try {
        const itemId = req.params.id;
        const { itemname, itemdescription, concerntype } = req.body;

        if (!itemId) {
            return res.status(400).json({ message: "Item ID is required" });
        }

        const item = await Item.findById(itemId);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        const updatedItem = await Item.findByIdAndUpdate(
            itemId,
            {
                itemname,
                itemdescription,
                concerntype
            },
            { new: true }
        );

        res.json({ item: updatedItem });
    } catch (error) {
        console.error("Error during updateItem:", error);
        res.status(500).json({ message: "Error updating item" });
    }
}

const deleteItem = async (req, res) => {
    try {
        const itemId = req.params.id;
        if (!itemId) {
            return res.status(400).json({ message: "Item ID is required" });
        }

        const item = await Item.findById(itemId);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        await Item.deleteOne({ _id: itemId });
        res.json({ message: "Item deleted successfully" });
    } catch (error) {
        console.error("Error during deleteItem:", error);
        res.status(500).json({ message: "Error deleting item" });
    }
}

module.exports = {
    fetchItem,
    fetchUserSpecificItems,
    fetchItems,
    createItem,
    updateItem,
    deleteItem
};
