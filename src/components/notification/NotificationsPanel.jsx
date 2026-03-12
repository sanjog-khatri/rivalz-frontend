import { X } from "lucide-react";
import { FloatingArrow } from "@floating-ui/react";

export default function NotificationsPanel({
  context,
  getFloatingProps,
  floatingStyles,
  refs,
  arrowRef,
  placement,
}) {
  const notifications = [
    { id: 1, text: "🔥 Your battle got 12 new votes", time: "2m ago" },
    { id: 2, text: "🏆 You entered Top 10 in Design", time: "1h ago" },
    { id: 3, text: "💬 New comment on your battle", time: "3h ago" },
  ];

  return (
    <div
      ref={refs.setFloating}
      style={floatingStyles}
      className="
        z-50 w-80 sm:w-96 max-h-[min(70vh,500px)] overflow-y-auto
        bg-background border border-border rounded-xl shadow-2xl
        focus:outline-none
      "
      {...getFloatingProps()}
    >
      <FloatingArrow
        ref={arrowRef}
        context={context}
        className="fill-background stroke-border"
        strokeWidth={1}
      />

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <button
            onClick={() => context.onOpenChange(false)}
            className="p-1.5 rounded-full hover:bg-muted transition"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {notifications.length === 0 ? (
          <div className="py-10 text-center text-muted-foreground">
            No new notifications yet
          </div>
        ) : (
          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="
                  rounded-lg bg-muted/50 p-3 hover:bg-muted/80 transition
                  cursor-pointer
                "
              >
                <p className="text-sm">{n.text}</p>
                <span className="text-xs text-muted-foreground mt-1 block">
                  {n.time}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 pt-4 border-t text-center">
          <button className="text-sm text-primary hover:underline font-medium">
            View all notifications →
          </button>
        </div>
      </div>
    </div>
  );
}