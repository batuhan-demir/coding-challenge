function validatePostData(activity){

    if(activity.type === undefined || activity.status === undefined || activity.customerId === undefined || activity.notes === undefined) {
        return {error: "Missing required fields. Required fields are: type, status, customerId, notes"}
    }

     if(activity.type !== "call" && activity.type !== "email" && activity.type !== "document-review" && activity.type !== "verification-check") {
        return {error: "Invalid type"}
    }

    if(activity.status !== "pending" && activity.status !== "in-progress" && activity.status !== "completed") {
        return {error: "Invalid status"}
    }

    if(typeof activity.customerId !== "string") {
        return {error: "Invalid customerId"}
    }

    if(activity.customerId.trim() === "") {
        return {error: "customerId cannot be empty"}
    }

    if(typeof activity.notes !== "string") {
        return {error: "Invalid notes"}
    }
}

module.exports = {
    validatePostData
}