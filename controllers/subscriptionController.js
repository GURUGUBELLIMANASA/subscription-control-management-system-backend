
const {
    subscribeToPlan,
    getUserSubscriptions,
    getAllSubscriptions
} = require("../services/subscriptionService");

// Subscribe to a plan
const subscribe = async (req, res) => {
    try {
        const subscription = await subscribeToPlan(
            req.user.id,
            req.body.planId
        );

        res.status(201).json({
            message: "Subscription successful",
            data: subscription
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get logged-in user's subscriptions
const getMine = async (req, res) => {
    try {
        const subscriptions = await getUserSubscriptions(req.user.id);

        res.status(200).json({ data: subscriptions });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Get all subscriptions
const getAll = async (req, res) => {
    try {
        const subscriptions = await getAllSubscriptions();

        res.status(200).json({ data: subscriptions });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    subscribe,
    getMine,
    getAll
};
