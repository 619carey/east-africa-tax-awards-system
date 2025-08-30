import { awardCategories } from "../lib/data";
import { Link } from "react-router-dom";
import { Button, Card, CardBody, CardHeader } from "@heroui/react";

export function AwardsGrid() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Award Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the diverse categories recognizing excellence across the
            East African tax ecosystem.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {awardCategories.map((category) => (
            <Card
              key={category.id}
              className="overflow-hidden hover:shadow-lg transition-shadow border-2 h-full flex flex-col"
            >
              <div className="aspect-video relative flex-shrink-0">
                <img
                  src={category.image || "/placeholder"}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <CardHeader className="pb-2 flex-shrink-0">
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </CardHeader>

              <CardBody className="flex-grow flex flex-col">
                <p className="text-muted-foreground line-clamp-3 mb-4 flex-grow">
                  {category.purpose}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                  <span className="text-sm text-muted-foreground bg-gray-100 px-3 py-1 rounded-full">
                    {category.subtypes.length} subcategories
                  </span>
                  <Button
                    as={Link}
                    to={`/awards/${category.id}`}
                    variant="bordered"
                    size="sm"
                    className="text-primary border-primary border-1 rounded-lg"
                  >
                    View Details
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
