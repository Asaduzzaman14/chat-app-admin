"use client";

import { useGetData } from "@/app/utils/fetch/axiosConfig/FetchData";
import Pagination from "@/components/shared/pagination/Pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LIMIT } from "@/lib/Constant";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function AllPostsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // ✅ Properly parse page number
  const pageParam = Number(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(searchQuery);

  // API query string
  const queryString = `?page=${pageParam}&limit=${LIMIT}&searchTerm=${searchQuery}`;

  const { data, isLoading } = useGetData<any>(
    ["products", pageParam, searchQuery],
    `/product/find-all-products${queryString}`
  );

  // ✅ handle search submit
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/admin/users?page=1&search=${searchTerm}`);
  };

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  const totalPages = Math.ceil(data?.data?.meta?.total / LIMIT) || 1;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
        <p className="text-gray-600">
          a Manage all social media account listings
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="mb-6 flex items-center space-x-2"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search..."
            className="bg-white border border-gray-200 pl-10 h-10 w-full"
          />
        </div>
        <Button type="submit" className="h-10 px-4">
          Search
        </Button>
      </form>
      {/* Posts List */}
      <div className="space-y-4">
        {data?.data?.data?.map((post: any) => (
          <Card key={post.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                {/* Platform Icon */}
                <div className="flex-shrink-0">
                  {post.platform === "YouTube" && (
                    <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">▶</span>
                    </div>
                  )}
                  {post.platform === "Facebook" && (
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">f</span>
                    </div>
                  )}
                  {post.platform === "Instagram" && (
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">📷</span>
                    </div>
                  )}
                  {post.platform === "Twitter" && (
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">𝕏</span>
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div className="flex-1">
                  <div className="mb-2">
                    <h3 className="font-semibold text-gray-900">{post.type}</h3>
                    <p className="text-sm text-gray-500">
                      Order ID: {post.orderId}
                    </p>
                    <p className="text-sm text-gray-500">
                      Posted: {post.posted}
                    </p>
                  </div>

                  <div className="space-y-1 text-sm mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">💰 Seller:</span>
                      <span className="text-gray-900">{post.accountType}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">🏷️ Seller:</span>
                      <span className="text-gray-900">{post.buyer}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-600">Channel link:</span>
                      <div className="flex items-center space-x-1">
                        {post.platform === "YouTube" && (
                          <span className="text-red-500">📺</span>
                        )}
                        {post.platform === "Facebook" && (
                          <span className="text-blue-500">📘</span>
                        )}
                        {post.platform === "Instagram" && (
                          <span className="text-purple-500">📷</span>
                        )}
                        {post.platform === "Twitter" && (
                          <span className="text-black">🐦</span>
                        )}
                        <span className="text-blue-500 underline">
                          {post.link}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Price: </span>
                    <span className="font-semibold text-gray-900">
                      {post.price}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ✅ Pagination */}
      <Pagination
        total={totalPages}
        perPage={LIMIT}
        currentPage={pageParam}
        route={searchQuery}
      />
    </div>
  );
}
