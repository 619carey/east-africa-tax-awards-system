import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardBody,
  Input,
  Textarea,
  Button,
  Select,
  SelectItem,
} from "@heroui/react";
import { awardCategories } from "../lib/data";
import { useNominations } from "../lib/hooks/use-nominations";

export function NominationForm() {
  const navigate = useNavigate();
  const { addNomination } = useNominations();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubtype, setSelectedSubtype] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nomineeName: "",
    nomineeOrganization: "",
    nomineeEmail: "",
    nomineePhone: "",
    nominatorName: "",
    nominatorOrganization: "",
    nominatorEmail: "",
    relationship: "",
    justification: "",
  });

  const selectedCategoryData = awardCategories.find(
    (cat) => cat.id === selectedCategory
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      addNomination({
        categoryId: selectedCategory,
        subtypeTitle: selectedSubtype,
        nomineeInfo: {
          name: formData.nomineeName,
          organization: formData.nomineeOrganization,
          email: formData.nomineeEmail,
          phone: formData.nomineePhone,
        },
        nominatorInfo: {
          name: formData.nominatorName,
          organization: formData.nominatorOrganization,
          email: formData.nominatorEmail,
          relationship: formData.relationship,
        },
        justification: formData.justification,
      });

      alert(`Nomination for ${selectedSubtype} submitted successfully!`);
      navigate("/nominations");
    } catch (error) {
      alert("There was an error submitting your nomination. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  px-4">
      <Card className="w-full max-w-2xl border border-gray-200 shadow-lg rounded-2xl">
        <CardHeader className="flex flex-col items-start border-b border-gray-100 bg-white p-6 rounded-t-2xl">
          <h1 className="text-2xl font-bold">Submit a Nomination</h1>
          <p className="text-gray-600 mt-2 text-sm">
            Nominate an outstanding professional or organization for recognition
            at the East Africa Tax Awards.
          </p>
        </CardHeader>

        <CardBody className="p-6 bg-white">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Award Category Selection */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700   mb-2">
                  Award Category
                </label>
                <Select
                  selectedKeys={[selectedCategory]}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full "
                  placeholder="Select a category"
                >
                  {awardCategories.map((category) => (
                    <SelectItem
                      key={category.id}
                      className="bg-gray-200 border-1"
                    >
                      {category.title}
                    </SelectItem>
                  ))}
                </Select>
              </div>

              {selectedCategoryData && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Award Subcategory
                  </label>
                  <Select
                    selectedKeys={[selectedSubtype]}
                    onChange={(e) => setSelectedSubtype(e.target.value)}
                    className="w-full"
                    placeholder="Select a subcategory"
                  >
                    {selectedCategoryData.subtypes.map((subtype) => (
                      <SelectItem
                        key={subtype.title}
                        className="bg-gray-200 border-1"
                      >
                        {subtype.title}
                      </SelectItem>
                    ))}
                  </Select>
                </div>
              )}
            </div>

            <hr className="border-gray-200" />

            {/* Nominee Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Nominee Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={formData.nomineeName}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, nomineeName: e.target.value }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Organization"
                  value={formData.nomineeOrganization}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      nomineeOrganization: e.target.value,
                    }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.nomineeEmail}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, nomineeEmail: e.target.value }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Phone"
                  value={formData.nomineePhone}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, nomineePhone: e.target.value }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Nominator Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Your Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Your Full Name"
                  value={formData.nominatorName}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      nominatorName: e.target.value,
                    }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Your Organization"
                  value={formData.nominatorOrganization}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      nominatorOrganization: e.target.value,
                    }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Your Email"
                  type="email"
                  value={formData.nominatorEmail}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      nominatorEmail: e.target.value,
                    }))
                  }
                  required
                  className="border-1 rounded-xl"
                />
                <Input
                  label="Relationship to Nominee"
                  value={formData.relationship}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, relationship: e.target.value }))
                  }
                  placeholder="e.g., Colleague, Client, Industry peer"
                  required
                  className="border-1 rounded-xl"
                />
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Justification */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nomination Justification
              </h3>
              <Textarea
                value={formData.justification}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, justification: e.target.value }))
                }
                placeholder="Please provide a detailed justification, including specific achievements, impact, and why the nominee deserves recognition..."
                rows={6}
                className="rounded-lg border-1 p-3"
                required
              />
            </div>

            <Button
              type="submit"
              className="p-4 rounded-lg font-semibold"
              color="primary"
              disabled={loading || !selectedCategory || !selectedSubtype}
            >
              {loading ? "Submitting..." : "Submit Nomination"}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
