import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const CreateNewUser = mutation({
    args: {
        name: v.string(),
        email: v.string(),
        picture: v.string(),
    },
    handler: async (ctx, args) => {
        // Check if the user already exists
        const existingUser = await ctx.db.query("users").filter(q => q.eq(q.field("email"), args.email)).first();

        if (existingUser) {
            return existingUser._id;
        }
        return await ctx.db.insert("users", { name: args.name, email: args.email, picture: args.picture });
    },
});