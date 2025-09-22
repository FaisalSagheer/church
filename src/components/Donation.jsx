'use client'
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, CreditCard, Repeat, Gift } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";


const DonationModal = ({ open, onOpenChange }) => {
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  const donationPurposes = [
    { id: "general", title: "General Fund", description: "Support our church's daily operations and ministries" },
    { id: "building", title: "Building Fund", description: "Help maintain and improve our church facilities" },
    { id: "missions", title: "Missions", description: "Support our local and global outreach efforts" },
    { id: "youth", title: "Youth Ministry", description: "Invest in the next generation through youth programs" },
    { id: "community", title: "Community Kitchen", description: "Feed those in need in our community" }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-secondary">
        <DialogHeader>
          <DialogTitle className="text-3xl font-serif font-bold text-primary text-center mb-2">
            Support Our Ministry
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Your generous giving helps us serve our community and spread God's love
          </p>
        </DialogHeader>

        <Tabs defaultValue="one-time" className="mt-6">
          <TabsList className="grid w-full grid-cols-2 mb-6 gap-2">
            <TabsTrigger value="one-time" className="flex items-center space-x-2 text-primary">
              <Gift className="h-4 w-4" />
              <span className="">One-Time Gift</span>
            </TabsTrigger>
            <TabsTrigger value="recurring" className="flex items-center space-x-2 border">
              <Repeat className="h-4 w-4" />
              <span>Monthly Giving</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="one-time" className="space-y-6">
            {/* Amount Selection */}
            <div>
              <Label className="text-base font-semibold text-primary mb-4 block">Select Amount</Label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {predefinedAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant={selectedAmount === amount ? "default" : "outline"}
                    className="h-12 text-lg font-semibold"
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount("");
                    }}
                  >
                    ${amount}
                  </Button>
                ))}
              </div>
              <div className="relative">
                <Input
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="pl-8 h-12 text-lg bg-secondary"
                />
                <span className="absolute left-3 top-3 text-muted-foreground">$</span>
              </div>
            </div>

            {/* Purpose Selection */}
            <div>
              <Label className="text-base font-semibold text-primary mb-4 block">Choose Purpose</Label>
              <div className="space-y-2">
                {donationPurposes.map((purpose) => (
                  <Card key={purpose.id} className="p-4 hover:bg-accent/50 cursor-pointer transition-smooth border-2 hover:border-gold/50">
                    <div className="flex items-start space-x-3">
                      <input 
                        type="radio" 
                        name="purpose" 
                        id={purpose.id}
                        className="mt-1"
                      />
                      <div>
                        <label htmlFor={purpose.id} className="font-semibold text-primary cursor-pointer">
                          {purpose.title}
                        </label>
                        <p className="text-sm text-muted-foreground">{purpose.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recurring" className="space-y-6">
            <div className="text-center p-6 bg-gradient-card rounded-lg">
              <Heart className="h-12 w-12 text-gold-dark mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Monthly Partnership</h3>
              <p className="text-muted-foreground mb-4">
                Join our monthly giving program and become a sustained partner in ministry
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[25, 50, 100, 250].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    className="h-16 text-lg font-semibold"
                    onClick={() => setSelectedAmount(amount)}
                  >
                    ${amount}/mo
                  </Button>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Donor Information */}
        <div className="space-y-4">
          <Label className="text-base font-semibold text-primary">Donor Information</Label>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" className="bg-secondary"/>
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" className="bg-secondary"/>
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" className="bg-secondary"/>
          </div>
          <div>
            <Label htmlFor="phone">Phone (Optional)</Label>
            <Input id="phone" type="tel" className="bg-secondary"/>
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-4">
          <Label className="text-base font-semibold text-primary">Payment Method</Label>
          <Card className="p-4 bg-muted">
            <div className="flex items-center space-x-3 mb-4">
              <CreditCard className="h-5 w-5 text-gold-dark" />
              <span className="font-medium" >Credit/Debit Card</span>
            </div>
            <div className="space-y-3">
              <Input placeholder="Card Number" className="bg-secondary"/>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="MM/YY"  className="bg-secondary"/>
                <Input placeholder="CVV"  className="bg-secondary"/>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6">
          <Button 
            variant="ghost"
            size="lg" 
            onClick={() => onOpenChange(false)}
            className="flex-1 text-primary"
          >
            Cancel
          </Button>
          <Button variant="secondary" size="lg" className="flex-1">
            Complete Donation
          </Button>
        </div>

        {/* Security Notice */}
        <p className="text-xs text-center text-muted-foreground pt-4">
          Your donation is secure and processed through encrypted connections. 
          You will receive a receipt for tax purposes.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default DonationModal;