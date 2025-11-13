"use client";

import { useGetData } from "@/app/utils/fetch/axiosConfig/FetchData";
import Pagination from "@/components/shared/pagination/Pagination";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UserUpdateModal } from "@/components/UserUpdateModal";
import { MoreVertical, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function UsersPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const LIMIT = 2;

  // ✅ Properly parse page number
  const pageParam = Number(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(searchQuery);

  // API query string
  const queryString = `?status=active&page=${pageParam}&limit=${LIMIT}&searchTerm=${encodeURIComponent(searchQuery)}`;

  const { data, isLoading } = useGetData<any>(
    ["all-users", pageParam, searchQuery],
    `/users/all-users${queryString}`
  );

  // ✅ handle search submit
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newQuery = new URLSearchParams({
      page: "1",
      search: searchTerm,
      status: "active",
      limit: String(LIMIT),
    }).toString();

    router.push(`/admin/users?${newQuery}`);
  };

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  const totalPages = Math.ceil(data?.data?.meta?.total / LIMIT) || 1;
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };
  return (
    <div className="p-6">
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
            placeholder="Search users..."
            className="bg-white border border-gray-200 pl-10 h-10 w-full"
          />
        </div>
        <Button type="submit" className="h-10 px-4">
          Search
        </Button>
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
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">✉️ Status</span>
                  <span className="text-gray-900">: {user?.status}</span>
                </div>
              </div>

              <div className="mt-2 p-2 border">
                <Button variant={"default"} size={"sm"} className="p-1 text-sm py-0" onClick={() => handleOpenModal(user)}>Update</Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* ✅ Pagination */}
        <Pagination
          total={totalPages}
          perPage={LIMIT}
          currentPage={pageParam}
          route={searchQuery}
        />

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
      {/* ✅ Modal Component */}
      {selectedUser && (
        <UserUpdateModal
          open={isModalOpen}
          onClose={handleCloseModal}
          user={selectedUser}
        />
      )}
    </div>
  );
}
