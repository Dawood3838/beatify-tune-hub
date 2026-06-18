import { ComplaintForm } from "@/components/ComplaintForm";

export default function Complaints() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Support</h1>
        <p className="text-muted-foreground">
          Submit your complaints or issues here
        </p>
      </div>
      
      <ComplaintForm />
    </div>
  );
}