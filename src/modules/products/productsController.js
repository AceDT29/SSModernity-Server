async function addProductTest(req, res) {
    const { uid } = req.params;
    const { data: productsData } = req.body;
    if (req.user.uid !== uid) {
        return res.status(403).json({ ok: false, message: 'Forbidden: You can only add products to your own account' });
    }
    try {
        res.json({ ok: true, message: 'Product added successfully', product: productsData });
        console.log(productsData);
    } catch (error) {
        console.error('Error adding product:', error);
    }
}


export default {
    addProductTest,
}