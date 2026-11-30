import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useFlavors() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["flavors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFlavors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFlavorBySlug(slug: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["flavor", slug],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFlavorBySlug(slug);
    },
    enabled: !!actor && !isFetching && slug.length > 0,
  });
}

export function useGiftBoxes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["giftBoxes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listGiftBoxes();
    },
    enabled: !!actor && !isFetching,
  });
}
