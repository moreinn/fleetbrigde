import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createVehicle,
  deleteVehicle,
  getVehicle,
  getVehicleDocuments,
  getVehicleImages,
  getVehicles,
  updateVehicle,
  uploadVehicleImage,
  uploadVehicleDocument,
  deleteVehicleImage,
  deleteVehicleDocument,
} from "../api/vehicle.api";

export function useVehicles() {
  return useQuery({
    queryKey: ["vehicles"],
    queryFn: getVehicles,
  });
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ["vehicle", id],
    queryFn: () => getVehicle(id),
    enabled: !!id,
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicle,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: any;
    }) => updateVehicle(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });

      queryClient.invalidateQueries({
        queryKey: ["vehicle", variables.id],
      });
    },
  });
}

export function useDeleteVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVehicle,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });
}

export function useVehicleImages(vehicleId: string) {
  return useQuery({
    queryKey: ["vehicle-images", vehicleId],
    queryFn: () => getVehicleImages(vehicleId),
    enabled: !!vehicleId,
  });
}

export function useUploadVehicleImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      vehicleId,
      file,
    }: {
      vehicleId: string;
      file: File;
    }) => uploadVehicleImage(vehicleId, file),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["vehicle-images", variables.vehicleId],
      });
    },
  });
}

export function useDeleteVehicleImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVehicleImage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicle-images"],
      });
    },
  });
}

export function useVehicleDocuments(vehicleId: string) {
  return useQuery({
    queryKey: ["vehicle-documents", vehicleId],
    queryFn: () => getVehicleDocuments(vehicleId),
    enabled: !!vehicleId,
  });
}

export function useUploadVehicleDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      vehicleId,
      file,
      documentType,
    }: {
      vehicleId: string;
      file: File;
      documentType: string;
    }) =>
      uploadVehicleDocument(
        vehicleId,
        file,
        documentType
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["vehicle-documents", variables.vehicleId],
      });
    },
  });
}

export function useDeleteVehicleDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVehicleDocument,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicle-documents"],
      });
    },
  });
}