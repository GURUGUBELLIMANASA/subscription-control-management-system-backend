
const Subscription = require("../models/Subscription");
const Plan = require("../models/Plan");

// Subscribe to a plan
const subscribeToPlan = async (userId, planId) => {
    const plan = await Plan.findOne({
        _id: planId,
        isActive: true
    });

    if (!plan) {
        throw new Error("Plan not found or inactive");
    }

    const existingSubscription = await Subscription.findOne({
        user: userId,
        status: "ACTIVE",
        endDate: { $gt: new Date() }
    });

    if (existingSubscription) {
        throw new Error("You already have an active subscription");
    }

    const startDate = new Date();
    const endDate = new Date(startDate);

    endDate.setDate(endDate.getDate() + plan.duration);

    const subscription = await Subscription.create({
        user: userId,
        plan: planId,
        startDate,
        endDate,
        status: "ACTIVE"
    });

    return subscription;
};

// Get subscriptions of a particular user
const getUserSubscriptions = async (userId) => {
    const subscriptions = await Subscription.find({
        user: userId
    }).populate("plan", "name price duration");

    return subscriptions;
};

// Get all subscriptions (Admin)
const getAllSubscriptions = async () => {
    const subscriptions = await Subscription.find()
        .populate("user", "name email")
        .populate("plan", "name price duration");

    return subscriptions;
};

module.exports = {
    subscribeToPlan,
    getUserSubscriptions,
    getAllSubscriptions
};
