import { Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { awardCategories } from "../lib/data";
import { Button } from "@heroui/react";

export function AwardCategoryPage({ categorySlug }: { categorySlug: string }) {
  const category = awardCategories.find((c) => c.id === categorySlug);
  if (!category) return <Navigate to="/awards" replace />;

  return (
    <>
      <div className="container mt-8">
        <Link
          to="/awards"
          className="inline-flex items-center text-gray-700 hover:text-gray-900 pt-20"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back to Awards
        </Link>
      </div>

      <section className="container py-12 space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={category.image || "/placeholder.svg"}
            alt={category.title}
            className="w-full md:w-1/3 h-auto rounded-lg object-cover shadow-sm"
          />
          <div className="md:flex-1">
            <h1 className="text-3xl font-bold mb-4">{category.title}</h1>
            <p className="text-lg text-gray-700">{category.purpose}</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Award Sub-categories</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.subtypes.map((s, idx) => (
              <div
                key={idx}
                className="
                  bg-white
                  border border-primary
                  rounded-lg
                  p-6
                  hover:shadow-lg
                  transition
                  duration-200
                  ease-in-out
                "
              >
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground mb-4">{s.description}</p>

                <div className="inline-block bg-muted px-3 py-1 rounded-full mb-2">
                  <span className="text-sm font-medium">Eligibility:</span>{" "}
                  <span className="text-sm text-muted-foreground">
                    {s.eligibility}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button
            as={Link}
            to="/nominate"
            className="bg-primary text-white px-6 py-3 rounded-2xl"
          >
            Submit Nomination
          </Button>
        </div>
      </section>
    </>
  );
}
