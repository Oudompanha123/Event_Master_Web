"use client";

import { useEffect, useState } from "react";
import { allCategoryAction } from "@/entities/category/api/categoryAction";

export interface CategoryOption {
    categoryId: number;
    categoryName: string;
}

/** All of the organization's event categories (reloads when `reloadKey` changes). */
export function useCategories(reloadKey?: unknown): CategoryOption[] {
    const [categories, setCategories] = useState<CategoryOption[]>([]);
    useEffect(() => {
        let alive = true;
        allCategoryAction()
            .then((res) => alive && setCategories(Array.isArray(res?.payload) ? res.payload : []))
            .catch(() => alive && setCategories([]));
        return () => {
            alive = false;
        };
    }, [reloadKey]);
    return categories;
}
