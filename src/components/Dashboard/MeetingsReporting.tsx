import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Clock, FileText } from "lucide-react";

export const MeetingsReporting = () => {
  return (
    <div className="space-y-6">
      {/* Reporting Rhythm */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Reporting Rhythm
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border-l-4 border-l-success bg-success/5 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-success" />
                <h4 className="font-semibold text-sm">Daily Ops</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-2">Every morning 8:30 AM</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Harvest plan</li>
                <li>• Labour allocation</li>
                <li>• Weather check</li>
                <li>• Immediate issues</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-l-blueberry bg-blueberry/5 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-blueberry" />
                <h4 className="font-semibold text-sm">Weekly Business</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-2">Every Monday 10:00 AM</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Sales & orders</li>
                <li>• Yield vs target</li>
                <li>• Quality metrics</li>
                <li>• Cost review</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-l-raspberry bg-raspberry/5 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-raspberry" />
                <h4 className="font-semibold text-sm">Monthly Strategy</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-2">First Friday of month</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Financial review</li>
                <li>• KPI dashboard</li>
                <li>• Risk assessment</li>
                <li>• Next month plan</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-l-warning bg-warning/5 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-warning" />
                <h4 className="font-semibold text-sm">Quarterly Board</h4>
              </div>
              <p className="text-xs text-muted-foreground mb-2">End of each quarter</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Strategic review</li>
                <li>• Investment decisions</li>
                <li>• Expansion plans</li>
                <li>• Stakeholder update</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Meetings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Meetings & Decisions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { 
                date: "Today", 
                type: "Daily Ops", 
                attendees: "Farm Managers + Ops Head",
                decisions: ["Increase picking crew by 5 for peak harvest", "Apply foliar nutrition to Block B3"],
                nextActions: "Monitor weather for next 3 days"
              },
              { 
                date: "Yesterday", 
                type: "Quality Review", 
                attendees: "QC Team + Sales",
                decisions: ["Adjust grading standards for export", "Improve cold chain monitoring"],
                nextActions: "Install 2 more temp loggers"
              },
              { 
                date: "15 Oct", 
                type: "Weekly Business", 
                attendees: "Leadership Team",
                decisions: ["Approve ₹12L capex for shade nets", "Launch new SKU - 200g mixed pack"],
                nextActions: "Get vendor quotes by Friday"
              },
            ].map((meeting, idx) => (
              <div key={idx} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-muted-foreground">{meeting.date}</span>
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {meeting.type}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{meeting.attendees}</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Decisions:</p>
                    <ul className="text-xs space-y-1">
                      {meeting.decisions.map((decision, i) => (
                        <li key={i} className="text-foreground">• {decision}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Next Actions:</p>
                    <p className="text-xs text-foreground">{meeting.nextActions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Items Tracker */}
      <Card>
        <CardHeader>
          <CardTitle>Open Action Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { task: "Install temperature loggers in cold storage", owner: "Operations", due: "25 Oct", priority: "High" },
              { task: "Get quotes for shade net installation", owner: "Procurement", due: "22 Oct", priority: "Medium" },
              { task: "Finalize export certification renewal", owner: "Compliance", due: "30 Oct", priority: "High" },
              { task: "Review labour contract terms", owner: "HR", due: "05 Nov", priority: "Low" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.task}</p>
                  <p className="text-xs text-muted-foreground mt-1">Owner: {item.owner}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">Due: {item.due}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.priority === "High" ? "bg-critical/10 text-critical" :
                    item.priority === "Medium" ? "bg-warning/10 text-warning" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};