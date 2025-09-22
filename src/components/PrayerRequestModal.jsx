'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { Heart, Users, Lock, Phone } from "lucide-react";
import { useState } from "react";


const PrayerRequestModal = ({ open, onOpenChange }) => {
  const [isConfidential, setIsConfidential] = useState(false);

  const prayerCategories = [
    { id: "health", label: "Health & Healing", icon: Heart },
    { id: "family", label: "Family & Relationships", icon: Users },
    { id: "financial", label: "Financial Needs", icon: Heart },
    { id: "spiritual", label: "Spiritual Growth", icon: Heart },
    { id: "work", label: "Work & Career", icon: Heart },
    { id: "other", label: "Other", icon: Heart }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-secondary">
        <DialogHeader>
          <DialogTitle className="text-3xl font-serif font-bold text-primary text-center mb-2">
            Prayer Request
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            We believe in the power of prayer and would be honored to pray for you
          </p>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Contact Information */}
          <div className="space-y-4">
            <Label className="text-base font-semibold text-primary">Your Information</Label>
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

          {/* Prayer Category */}
          <div>
            <Label className="text-base font-semibold text-primary mb-4 block">Prayer Category</Label>
            <div className="grid md:grid-cols-2 gap-3">
              {prayerCategories.map((category) => (
                <Card key={category.id} className="p-4 hover:bg-accent/50 cursor-pointer transition-smooth border-2 hover:border-gold/50">
                  <div className="flex items-center space-x-3">
                    <input 
                      type="radio" 
                      name="category" 
                      id={category.id}
                      className="bg-secondary"
                    />
                    <category.icon className="h-5 w-5 text-gold-dark" />
                    <label htmlFor={category.id} className="font-medium cursor-pointer">
                      {category.label}
                    </label>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Prayer Request Details */}
          <div>
            <Label htmlFor="prayerRequest" className="text-base font-semibold text-primary">
              Your Prayer Request
            </Label>
            <Textarea 
              id="prayerRequest"
              rows={6}
              placeholder="Please share what you'd like us to pray for..."
              className="mt-2 bg-secondary"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Feel free to share as much or as little detail as you're comfortable with.
            </p>
          </div>

          {/* Privacy Options */}
          <Card className="p-6 bg-gradient-card">
            <h3 className="font-semibold text-primary mb-4 flex items-center">
              <Lock className="h-5 w-5 mr-2 text-gold-dark" />
              Privacy & Sharing
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox 
                  id="confidential"
                  checked={isConfidential}
                  onCheckedChange={(checked) => setIsConfidential(checked)}
                />
                <div>
                  <label htmlFor="confidential" className="font-medium cursor-pointer">
                    Keep this request confidential
                  </label>
                  <p className="text-sm text-muted-foreground">
                    Only our pastoral team will see this request. It will not be shared with prayer groups or the congregation.
                  </p>
                </div>
              </div>
              
              {!isConfidential && (
                <div className="pl-6 border-l-2 border-gold/30">
                  <div className="flex items-start space-x-3">
                    <Checkbox id="shareWithGroups" />
                    <div>
                      <label htmlFor="shareWithGroups" className="font-medium cursor-pointer">
                        Share with prayer groups
                      </label>
                      <p className="text-sm text-muted-foreground">
                        Allow our prayer teams and small groups to pray for this request (names may be shared).
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Follow-up Preferences */}
          <div>
            <Label className="text-base font-semibold text-primary mb-4 block">Follow-up Preferences</Label>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Checkbox id="pastoralContact" />
                <div>
                  <label htmlFor="pastoralContact" className="font-medium cursor-pointer">
                    I would like a pastor to contact me
                  </label>
                  <p className="text-sm text-muted-foreground">
                    A member of our pastoral team will reach out within 24-48 hours.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Checkbox id="prayerUpdates" />
                <div>
                  <label htmlFor="prayerUpdates" className="font-medium cursor-pointer">
                    Send me prayer updates and encouragement
                  </label>
                  <p className="text-sm text-muted-foreground">
                    Receive weekly prayer updates and encouragement from our team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <Card className="p-6 bg-gold/10 border-gold/30">
            <div className="flex items-start space-x-3">
              <Phone className="h-6 w-6 text-gold-dark mt-1" />
              <div>
                <h3 className="font-semibold text-primary mb-2">Urgent Prayer Needs</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  If this is an urgent prayer need or emergency, please call our prayer hotline:
                </p>
                <p className="font-semibold text-gold-dark text-lg">(951) 555-PRAY</p>
                <p className="text-sm text-muted-foreground">Available 24/7</p>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <Button 
              variant="ghost" 
              onClick={() => onOpenChange(false)}
              className="flex-1 text-primary"
              size="lg"
            >
              Cancel
            </Button>
            <Button variant="secondary" size="lg" className="flex-1">
              Submit Prayer Request
            </Button>
          </div>

          {/* Assurance Message */}
          <div className="text-center p-4 bg-accent/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              "Therefore I tell you, whatever you ask for in prayer, believe that you have received it, and it will be yours." - Mark 11:24
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrayerRequestModal;