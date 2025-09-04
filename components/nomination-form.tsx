import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardBody, Button } from "@heroui/react";
import { awardCategories } from "../lib/data";
import { useNominations } from "../lib/hooks/use-nominations";
import { FormInput } from "./form-input";
import { FormSelect } from "./form-select";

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

  const handleInputChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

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
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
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
            <div className="space-y-4">
              <FormSelect
                label="Award Category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                options={awardCategories.map((cat) => ({
                  value: cat.id,
                  label: cat.title,
                }))}
                required
                placeholder="Select a category"
              />

              {selectedCategoryData && (
                <FormSelect
                  label="Award Subcategory"
                  value={selectedSubtype}
                  onChange={(e) => setSelectedSubtype(e.target.value)}
                  options={selectedCategoryData.subtypes.map((subtype) => ({
                    value: subtype.title,
                    label: subtype.title,
                  }))}
                  required
                  placeholder="Select a subcategory"
                />
              )}
            </div>

            <hr className="border-gray-200" />

            {/* Nominee Info*/}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Nominee Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="Full Name"
                  value={formData.nomineeName}
                  onChange={handleInputChange("nomineeName")}
                  required
                />
                <FormInput
                  label="Organization"
                  value={formData.nomineeOrganization}
                  onChange={handleInputChange("nomineeOrganization")}
                  required
                />
                <FormInput
                  label="Email"
                  type="email"
                  value={formData.nomineeEmail}
                  onChange={handleInputChange("nomineeEmail")}
                  required
                />
                <FormInput
                  label="Phone"
                  value={formData.nomineePhone}
                  onChange={handleInputChange("nomineePhone")}
                  required
                />
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Nominator Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Your Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput
                  label="Your Full Name"
                  value={formData.nominatorName}
                  onChange={handleInputChange("nominatorName")}
                  required
                />
                <FormInput
                  label="Your Organization"
                  value={formData.nominatorOrganization}
                  onChange={handleInputChange("nominatorOrganization")}
                  required
                />
                <FormInput
                  label="Your Email"
                  type="email"
                  value={formData.nominatorEmail}
                  onChange={handleInputChange("nominatorEmail")}
                  required
                />
                <FormInput
                  label="Relationship to Nominee"
                  value={formData.relationship}
                  onChange={handleInputChange("relationship")}
                  placeholder="e.g., Colleague, Client, Industry peer"
                  required
                />
              </div>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nomination Justification
              </h3>
              <FormInput
                label=""
                value={formData.justification}
                onChange={handleInputChange("justification")}
                placeholder="Please provide a detailed justification, including specific achievements, impact, and why the nominee deserves recognition..."
                textarea
                rows={6}
                required
              />
            </div>

            <Button
              type="submit"
              className="p-4 rounded-lg font-semibold w-full"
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
