"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";


export default function Onboarding() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    state: "",
    income: "",
    occupation: "",
    education: "",
  });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send the data to your Python backend
      const res = await fetch("http://127.0.0.1:8000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          age: parseInt(formData.age),
          gender: formData.gender,
          state: formData.state,
          income: parseFloat(formData.income),
          occupation: formData.occupation,
          education: formData.education,
        }),
      });

      const data = await res.json();
      
      if (data.success) {
        router.push(`/dashboard/${data.user_id}`);
         // Redirect to the personalized dashboard        
      } else {
        alert("Something went wrong.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
    
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg shadow-lg border-stone-200">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-stone-800">Check Eligibility</CardTitle>
          <CardDescription className="text-stone-500">
            Enter your details to discover government schemes you qualify for.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="Rahul Kumar" required onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" name="age" type="number" placeholder="24" required onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <select 
                  id="gender" 
                  name="gender" 
                  className="flex h-10 w-full items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
                  required 
                  onChange={handleChange}
                >
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" name="state" placeholder="Jharkhand" required onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="income">Annual Income (₹)</Label>
                <Input id="income" name="income" type="number" placeholder="250000" required onChange={handleChange} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="occupation">Occupation</Label>
                <Input id="occupation" name="occupation" placeholder="Student" required onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="education">Education Level</Label>
                <select 
                  id="education" 
                  name="education" 
                  className="flex h-10 w-full items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
                  required 
                  onChange={handleChange}
                >
                  <option value="">Select...</option>
                  <option value="10th Pass">10th Pass</option>
                  <option value="12th Pass">12th Pass</option>
                  <option value="Graduate">Graduate</option>
                  <option value="Post Graduate">Post Graduate</option>
                </select>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-teal-600 hover:bg-teal-700 text-white mt-6"
              disabled={loading}
            >
              {loading ? "Analyzing Profile..." : "Find My Schemes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

