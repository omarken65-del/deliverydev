import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Truck } from "lucide-react";
import { deliveryLocations, getDeliveryFee } from "@/data/deliveryLocations";

interface DeliveryLocationSelectorProps {
  onLocationChange: (county: string, town: string, area: string, deliveryFee: number) => void;
  selectedCounty?: string;
  selectedTown?: string;
  selectedArea?: string;
}

export function DeliveryLocationSelector({
  onLocationChange,
  selectedCounty = "",
  selectedTown = "",
  selectedArea = ""
}: DeliveryLocationSelectorProps) {
  const [county, setCounty] = useState(selectedCounty);
  const [town, setTown] = useState(selectedTown);
  const [area, setArea] = useState(selectedArea);

  const counties = [...new Set(deliveryLocations.map(loc => loc.county))].sort();
  const towns = county ? deliveryLocations.filter(loc => loc.county === county) : [];
  const areas = town ? deliveryLocations.find(loc => loc.county === county && loc.town === town)?.areas || [] : [];
  
  const deliveryFee = county && town ? getDeliveryFee(county, town) : 0;

  const handleCountyChange = (newCounty: string) => {
    setCounty(newCounty);
    setTown("");
    setArea("");
    onLocationChange(newCounty, "", "", 0);
  };

  const handleTownChange = (newTown: string) => {
    setTown(newTown);
    setArea("");
    const fee = getDeliveryFee(county, newTown);
    onLocationChange(county, newTown, "", fee);
  };

  const handleAreaChange = (newArea: string) => {
    setArea(newArea);
    const fee = getDeliveryFee(county, town);
    onLocationChange(county, town, newArea, fee);
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Delivery Location
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* County Selection */}
          <div className="space-y-2">
            <Label htmlFor="county">County</Label>
            <Select value={county} onValueChange={handleCountyChange}>
              <SelectTrigger className="w-full bg-background border-border">
                <SelectValue placeholder="Select county" />
              </SelectTrigger>
              <SelectContent className="bg-background border-border shadow-premium z-50">
                {counties.map((countyName) => (
                  <SelectItem 
                    key={countyName} 
                    value={countyName}
                    className="hover:bg-accent/10 focus:bg-accent/10"
                  >
                    {countyName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Town Selection */}
          <div className="space-y-2">
            <Label htmlFor="town">Town</Label>
            <Select value={town} onValueChange={handleTownChange} disabled={!county}>
              <SelectTrigger className="w-full bg-background border-border">
                <SelectValue placeholder="Select town" />
              </SelectTrigger>
              <SelectContent className="bg-background border-border shadow-premium z-50">
                {towns.map((location) => (
                  <SelectItem 
                    key={location.town} 
                    value={location.town}
                    className="hover:bg-accent/10 focus:bg-accent/10"
                  >
                    {location.town}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Area Selection */}
          <div className="space-y-2">
            <Label htmlFor="area">Area/Estate</Label>
            <Select value={area} onValueChange={handleAreaChange} disabled={!town}>
              <SelectTrigger className="w-full bg-background border-border">
                <SelectValue placeholder="Select area" />
              </SelectTrigger>
              <SelectContent className="bg-background border-border shadow-premium z-50 max-h-60">
                {areas.map((areaName) => (
                  <SelectItem 
                    key={areaName} 
                    value={areaName}
                    className="hover:bg-accent/10 focus:bg-accent/10"
                  >
                    {areaName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Delivery Fee Display */}
        {county && town && (
          <div className="flex items-center justify-between p-4 bg-gradient-fresh rounded-lg border">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-accent" />
              <span className="font-medium">Delivery Fee:</span>
            </div>
            <Badge variant={deliveryFee === 0 ? "default" : "secondary"} className="text-sm">
              {deliveryFee === 0 ? "FREE" : `KSh ${deliveryFee}`}
            </Badge>
          </div>
        )}

        {/* Selected Location Summary */}
        {county && town && area && (
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-foreground">Selected Delivery Location:</p>
            <p className="text-sm text-muted-foreground">
              {area}, {town}, {county}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}