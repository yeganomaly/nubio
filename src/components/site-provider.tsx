"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/sonner";
import { faDate, type Order, type Profile } from "@/lib/nubio";
import {
  getServerSnapshot,
  getSnapshot,
  siteActions,
  subscribe,
  type SiteState,
} from "@/lib/site-store";

export function useSite() {
  const state: SiteState = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  return { ...state, ...siteActions };
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const { profile, request } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return (
    <>
      {children}
      <RequestDialog
        open={request.open}
        subject={request.subject}
        profile={profile}
        onOpenChange={(open) => {
          if (!open) siteActions.closeRequest();
        }}
        onSubmit={(order) => {
          siteActions.addOrder(order);
          siteActions.closeRequest();
          toast.success("درخواستت ثبت شد! توی «درخواست‌های من» می‌تونی ببینیش.");
        }}
      />
      <Toaster dir="rtl" position="bottom-left" />
    </>
  );
}

function RequestDialog({
  open,
  subject,
  profile,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  subject: string;
  profile: Profile | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (order: Order) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            ثبت درخواست
          </span>
          <DialogTitle>{subject}</DialogTitle>
          <DialogDescription>
            چند جزئیات رو بده تا بتونیم دقیق‌تر برگردیم.
          </DialogDescription>
        </DialogHeader>
        <RequestForm subject={subject} profile={profile} onSubmit={onSubmit} />
      </DialogContent>
    </Dialog>
  );
}

function RequestForm({
  subject,
  profile,
  onSubmit,
}: {
  subject: string;
  profile: Profile | null;
  onSubmit: (order: Order) => void;
}) {
  const [name, setName] = React.useState(profile?.name ?? "");
  const [contact, setContact] = React.useState(profile?.email ?? "");
  const [desc, setDesc] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = name.trim();
    const c = contact.trim();
    if (!n || !c) return;
    onSubmit({
      id: Date.now(),
      subject,
      name: n,
      contact: c,
      desc: desc.trim(),
      date: faDate(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="request-name">نام</Label>
        <Input
          id="request-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام تو"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="request-contact">ایمیل یا شماره تماس</Label>
        <Input
          id="request-contact"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="you@example.com"
          dir="ltr"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="request-desc">چی می‌خوای بسازیم؟</Label>
        <Textarea
          id="request-desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="یه جمله درباره نیازت..."
          rows={3}
        />
      </div>
      <Button type="submit" size="lg" className="mt-2 w-full">
        ثبت درخواست
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        نمونه: درخواست فقط داخل همین مرورگر ذخیره می‌شود.
      </p>
    </form>
  );
}
