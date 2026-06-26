"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function Home() {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/schemes")
      .then((res) => res.json())
      .then((data) => {
        setSchemes(data.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching schemes:", err));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">JanSahay AI</h1>
        <p className="text-slate-600 mb-8">Discover Government Schemes you are eligible for.</p>

        {loading ? (
          <p>Loading schemes from backend...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schemes.map((scheme) => (
              <Card key={scheme.id}>
                <CardHeader>
                  <CardTitle>{scheme.scheme_name}</CardTitle>
                  <CardDescription>{scheme.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-700 mb-4">{scheme.description}</p>
                  <a 
                    href={scheme.official_link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-blue-600 text-sm font-semibold hover:underline"
                  >
                    Official Link &rarr;
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}