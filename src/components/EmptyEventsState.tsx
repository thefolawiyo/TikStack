interface EmptyEventsStateProps {
  description?: string;
}

export function EmptyEventsState({
  description = 'No event match your search keywords at the moment. Try a different keyword.',
}: EmptyEventsStateProps) {
  return (
    <div className="mx-auto flex min-h-[480px] max-w-[588px] flex-col items-center justify-center py-20 text-center">
      <img
        src="/assets/empty_search_state.png"
        alt=""
        className="size-[200px] object-contain"
      />
      <h2 className="mt-6 font-display text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#2e2e2e] sm:text-[36px] sm:leading-[1.15]">
        No result found.
      </h2>
      <p className="mt-2 text-[16px] leading-[24px] text-[#807e7e]">{description}</p>
    </div>
  );
}
