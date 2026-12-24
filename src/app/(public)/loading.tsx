/** Keeps the light page in place while a page that needs the database loads. */
export default function PublicLoading() {
  return (
    <div
      role="status"
      className="min-h-[70svh] bg-[linear-gradient(var(--peach),transparent_20rem)] pt-28 md:pt-36"
    >
      <span className="sr-only">Loading</span>
      <div className="mx-auto grid w-full max-w-[58rem] gap-5 px-5 motion-safe:animate-pulse md:px-8">
        <div className="h-10 w-40 rounded-md bg-white" />
        <div className="h-16 w-3/4 rounded-md bg-white" />
        <div className="mt-6 h-80 rounded-[10px] bg-white" />
      </div>
    </div>
  );
}
