"use client";

import { useGetData } from "@/app/utils/fetch/axiosConfig/FetchData";
import AddSocial from "@/components/AddSocial";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type ISocial = {
  _id: string;
  key: string; // backend field for type
  img: string; // backend field for icon
  meta: { url: string };
  active: boolean;
};

const LIMIT = 20;

const Social = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageParam = Number(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSocial, setSelectedSocial] = useState<ISocial | null>(null);

  const queryString = `?page=${pageParam}&limit=${LIMIT}&searchTerm=${encodeURIComponent(searchQuery)}`;
  const { data, isLoading, refetch } = useGetData<any>(
    ["social", queryString],
    `/asset${queryString}`
  );

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  const totalPages = Math.ceil(data?.meta?.total / LIMIT) || 1;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/asset?page=1&search=${searchTerm}&limit=${LIMIT}`);
  };

  const handleOpenModal = (item: ISocial | null) => {
    setSelectedSocial(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedSocial(null);
    setIsModalOpen(false);
  };

  if (isLoading) return <p className="p-5">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-5">
      <h2 className="text-2xl font-semibold pb-5">Social Settings</h2>

      {/* Add Button */}
      <Button onClick={() => handleOpenModal(null)} className="mb-4">
        Add Social
      </Button>

      {/* List of socials */}
      {data?.data?.map((item: ISocial) => (
        <Card key={item._id} className="bg-white mb-3">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">Type: {item.key}</p>
                <p className="text-gray-600">URL: {item.meta?.url}</p>
                <p className="text-sm">{item.active ? "Active" : "Inactive"}</p>
              </div>

              <Button variant="outline" onClick={() => handleOpenModal(item)}>
                Edit
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md relative">
            {/* Close button */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={handleCloseModal}
            >
              ✕
            </button>

            {/* Add/Edit form */}
            <AddSocial
              onSuccess={() => {
                refetch();
                handleCloseModal();
              }}
              // Pass selected item for edit
              key={selectedSocial?._id} // remount form on edit
              {...(selectedSocial
                ? {
                  initialValues: {
                    type: selectedSocial.key,
                    url: selectedSocial.meta?.url || "",
                    icon: selectedSocial.img,
                    isActive: selectedSocial.active,
                  },
                  assetId: selectedSocial._id, // optional, if you want PATCH
                }
                : {})}
            />
          </div>
        </div>
      )}


    </div>
  );
};

export default Social;
