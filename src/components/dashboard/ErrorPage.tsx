import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home, RefreshCw } from "lucide-react";

interface ErrorPageProps {
  type?: "error" | "not-found";
}

const ErrorPage = ({ type = "error" }: ErrorPageProps) => {
  const routeError = useRouteError();

  const isNotFound =
    type === "not-found" ||
    (isRouteErrorResponse(routeError) && routeError.status === 404);

  const title = isNotFound ? "Page Not Found" : "Something Went Wrong";

  const description = isNotFound
    ? "The page you're looking for doesn't exist, may have been moved, or is no longer available."
    : "We're sorry, but something unexpected happened. Please try again or return to the homepage.";

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <main className="min-h-screen bg-[#15181e] flex items-center justify-center px-5 py-16 text-white">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#D91222]/10">
          {isNotFound ? (
            <span className="text-3xl font-bold text-[#D91222]">404</span>
          ) : (
            <AlertTriangle className="h-10 w-10 text-[#D91222]" />
          )}
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D91222]">
          AvendCrest
        </p>

        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">{title}</h1>

        <p className="mx-auto mb-9 max-w-md text-base leading-7 text-[#ADAEB0]">
          {description}
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D91222] px-6 py-3 font-semibold text-white transition hover:bg-[#b80f1d]"
          >
            <Home size={18} />
            Back to Home
          </Link>

          {!isNotFound && (
            <button
              onClick={handleRetry}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
          )}

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-[#ADAEB0] transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {import.meta.env.DEV && routeError ? (
          <details className="mt-10 rounded-lg border border-white/10 bg-[#0f1115] p-4 text-left">
            <summary className="cursor-pointer text-sm font-semibold text-[#ADAEB0]">
              Developer error details
            </summary>

            <pre className="mt-4 overflow-auto whitespace-pre-wrap break-words text-xs text-red-300">
              {routeError instanceof Error
                ? routeError.stack || routeError.message
                : String(routeError)}
            </pre>
          </details>
        ) : null}
      </div>
    </main>
  );
};

export default ErrorPage;
