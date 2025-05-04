import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";

export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    parentId: v.optional(v.id("pages")),
    type: v.optional(v.union(v.literal("document"), v.literal("database")))
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const document = await ctx.db.insert("pages", {
      title: args.title,
      content: args.content,
      parentId: args.parentId,
      ownerId: identity.tokenIdentifier as Id<"users">,
      type: args.type || "document"
    });

    return document;
  }
});

export const get = query({
  args: {
    documentId: v.id("pages")
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const document = await ctx.db.get(args.documentId);
    
    if (!document) {
      return null;
    }

    if (document.ownerId !== identity.tokenIdentifier) {
      return null;
    }

    return document;
  }
});
