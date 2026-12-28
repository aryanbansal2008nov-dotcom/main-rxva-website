import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import operationsHubImage from "@/assets/riyadh-hub-1.jpg";
import operationsHubImage2 from "@/assets/riyadh-hub-2.jpg";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { flightRoutes } from "@/lib/routes";
const Operations = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">Operations & Routes</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover our global network and operational excellence
            </p>
          </div>
        </div>
      </section>

      {/* Hub Network */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Central Hub</h2>
          </div>
          
          <div className="grid md:grid-cols-2 items-start gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground mb-4">Riyadh: Our Global Hub of Excellence</h3>
              <p className="text-base text-foreground/90 leading-relaxed">
                At the heart of our operations lies Riyadh, our primary hub and gateway to the world. Positioned at the crossroads of Asia, Europe, and Africa, Riyadh connects our passengers and cargo to over 19+ international destinations with seamless efficiency.
              </p>
              <p className="text-base text-foreground/90 leading-relaxed">
                From here, we operate 19+ daily flights, supported by state-of-the-art facilities, advanced digital infrastructure, and a dedicated team ensuring smooth connections and world-class service. Riyadh is not just a hub — it is the beating heart of our network, powering growth, innovation, and global connectivity.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <img 
                src={operationsHubImage2} 
                alt="Operations Hub" 
                className="w-full h-auto rounded-lg shadow-elegant object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Route Map */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-8">Route Map</h2>
            <div className="flex justify-center">
              <iframe
                src="https://rxva-routes.vercel.app"
                title="Riyadh Air Virtual route map"
                loading="lazy"
                className="w-full max-w-5xl h-[600px] rounded-lg shadow-elegant border-0"
              />
            </div>
            <a
              href="https://rxva-routes.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-primary font-semibold underline underline-offset-4"
            >
              Open the route map in a new tab
            </a>
          </div>
        </div>
      </section>

      {/* Our Routes */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Routes</h2>
          </div>
          
          <div className="rounded-lg border bg-card shadow-card animate-slide-up">
            <Table className="min-w-[1100px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Route Number</TableHead>
                  <TableHead>Additional Flight(s) / Frequency</TableHead>
                  <TableHead>Departure ICAO</TableHead>
                  <TableHead>Arrival ICAO</TableHead>
                  <TableHead>Departure Airport</TableHead>
                  <TableHead>Arrival Airport</TableHead>
                  <TableHead>Flight Time</TableHead>
                  <TableHead>Aircraft</TableHead>
                  <TableHead>Airline</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flightRoutes.map((route, index) => (
                  <TableRow key={`${route.routeNumber}-${route.departureIcao}-${route.arrivalIcao}-${index}`}>
                    <TableCell className="font-bold text-primary whitespace-nowrap">{route.routeNumber}</TableCell>
                    <TableCell className="text-muted-foreground">{route.notes || "—"}</TableCell>
                    <TableCell className="font-semibold">{route.departureIcao}</TableCell>
                    <TableCell className="font-semibold">{route.arrivalIcao}</TableCell>
                    <TableCell>{route.departureAirport}</TableCell>
                    <TableCell>{route.arrivalAirport}</TableCell>
                    <TableCell className="whitespace-nowrap">{route.flightTime || "TBD"}</TableCell>
                    <TableCell className="whitespace-nowrap">{route.aircraft}</TableCell>
                    <TableCell className="whitespace-nowrap">{route.airline}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Operations;