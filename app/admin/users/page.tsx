"use client";

import { useGetData } from "@/app/utils/fetch/axiosConfig/FetchData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MoreVertical, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function UsersPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageNumber = searchParams.get("page") || "1";
  const searchQuery = searchParams.get("search") || ""; // ✅ URL থেকে search নিলাম
  const LIMIT = 10;

  const [searchTerm, setSearchTerm] = useState(searchQuery);

  // API query string
  const query = `?page=${pageNumber}&limit=${LIMIT}&search=${searchQuery}`;

  const { data, isLoading } = useGetData<any>(
    ["users/all-users", pageNumber, query, searchQuery],
    `/users/all-users${query}`
  );

  // ✅ handle search submit
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/admin/users?page=1&search=${searchTerm}`);
  };

  return (
    <div className="p-6">
      {/* Search */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            className="bg-white border border-gray-200 pl-10 h-10"
          />
        </div>
      </form>

      {/* Users List */}
      <div className="space-y-3">
        {data?.data?.data?.map((user: any, index: number) => (
          <Card key={index} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{user?.firstName}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {user?.lastName}
                    </h3>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="p-1">
                  <MoreVertical className="h-4 w-4 text-gray-400" />
                </Button>
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">📅 Joined</span>
                  <span className="text-gray-900">: {user?.createdAt}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">✉️ Email</span>
                  <span className="text-gray-900">: {user?.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">🔒 Password</span>
                  <span className="text-gray-900">: {user?.password}</span>
                </div>
                {user?.location && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">📍 Location</span>
                    <span className="text-gray-900">: {user?.location}</span>
                  </div>
                )}
                {user?.reports && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">⚠️ Profile Health</span>
                    <span className="text-gray-900">: {user?.reports}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Unblock Button */}
        <div className="text-center py-4">
          <Button
            variant="outline"
            className="bg-white border-gray-300 text-gray-700"
          >
            Unblock now
          </Button>
        </div>
      </div>
    </div>
  );
}
