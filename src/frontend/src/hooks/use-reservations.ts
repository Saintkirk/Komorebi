import { createActor } from "@/backend";
import type { CreateReservationRequest } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateReservation() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: CreateReservationRequest) => {
      if (!actor) throw new Error("El servicio no está disponible todavía.");
      return actor.createReservation(request);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["reservations"] });
    },
  });
}
