"use client";

import { useEffect, useState, use } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap the params promise (Next.js 15 requirement)
  const resolvedParams = use(params);
  const userId = resolvedParams.id;
  
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/dashboard/${userId}`)
      .then((res) => res.json())
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-xl text-stone-500 animate-pulse">Building your personalized dashboard...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-teal-700 rounded-xl p-8 text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-2">Welcome, {data.user.name}</h1>
          <p className="text-teal-100">
            Based on your profile as a {data.user.age}-year-old {data.user.occupation} from {data.user.state}, 
            we found the following schemes for you.
          </p>
        </div>

        {/* Schemes Grid */}
        <h2 className="text-2xl font-bold text-stone-800">Your Recommended Schemes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.recommended_schemes.map((scheme: any) => (
            <Card key={scheme.id} className="border-teal-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-1">
                  {scheme.category}
                </div>
                <CardTitle>{scheme.scheme_name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-600 text-sm mb-4">{scheme.description}</p>
                <div className="bg-stone-100 p-3 rounded-md mb-4 text-xs text-stone-700">
                  <span className="font-semibold">Eligibility:</span> {scheme.eligibility_criteria}
                </div>
                <a 
                  href={scheme.official_link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-block bg-stone-900 text-white text-sm px-4 py-2 rounded hover:bg-stone-800 transition-colors"
                >
                  Apply on Official Portal &rarr;
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </main>
  );
}