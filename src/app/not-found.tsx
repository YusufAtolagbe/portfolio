export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-2 text-3xl font-semibold">That page does not exist</h1>
        <a href="/" className="btn btn-primary mt-6">Back to the home page</a>
      </div>
    </div>
  );
}
