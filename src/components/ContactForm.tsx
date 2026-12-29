"use client";

import { useState, type FormEvent } from "react";
import { Alert, Box, Button, Field, Heading, Input, Stack, Text, Textarea } from "@chakra-ui/react";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Appointment request form.
 * `action` is a form backend URL (e.g. https://formspree.io/f/xxxx), set in
 * Site settings in Pages CMS. Without one, visitors get an email button instead.
 */
export function ContactForm({ action, email }: { action?: string; email?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  if (!action) {
    return (
      <Box bg="white" borderWidth="1px" borderColor="oat.200" rounded="2xl" p={{ base: "6", md: "8" }}>
        <Heading as="h2" fontFamily="heading" size="xl" color="sage.800" mb="2">
          Request an appointment
        </Heading>
        <Text color="inkMuted" mb="5">
          Tell me which services you're interested in and your availability, and I'll reach out
          within 48 hours.
        </Text>
        {email ? (
          <Button asChild colorPalette="gold" rounded="full">
            <a href={`mailto:${email}?subject=Appointment%20request`}>Email {email}</a>
          </Button>
        ) : null}
      </Box>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(action!, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Box bg="white" borderWidth="1px" borderColor="oat.200" rounded="2xl" p={{ base: "6", md: "8" }}>
      <Heading as="h2" fontFamily="heading" size="xl" color="sage.800" mb="2">
        Request an appointment
      </Heading>
      <Text color="inkMuted" mb="6">
        Share a little about what you're looking for and I'll reach out within 48 hours.
      </Text>

      {status === "sent" ? (
        <Alert.Root status="success" rounded="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Thank you!</Alert.Title>
            <Alert.Description>
              Your request has been sent. Someone will reach out within 48 hours to set up an
              appointment.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : (
        <form onSubmit={onSubmit} action={action} method="POST">
          <Stack gap="5">
            <Field.Root required>
              <Field.Label>
                Name <Field.RequiredIndicator />
              </Field.Label>
              <Input name="name" autoComplete="name" bg="oat.50" />
            </Field.Root>
            <Field.Root required>
              <Field.Label>
                Email <Field.RequiredIndicator />
              </Field.Label>
              <Input name="email" type="email" autoComplete="email" bg="oat.50" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Phone number</Field.Label>
              <Input name="phone" type="tel" autoComplete="tel" bg="oat.50" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Which services interest you, and when are you available?</Field.Label>
              <Textarea name="message" rows={5} bg="oat.50" />
            </Field.Root>
            {/* Honeypot for spam bots (Formspree convention) */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
            {status === "error" ? (
              <Text color="red.600" fontSize="sm">
                Something went wrong sending your request.{" "}
                {email ? `You can email ${email} directly.` : "Please try again."}
              </Text>
            ) : null}
            <Button type="submit" colorPalette="gold" rounded="full" alignSelf="flex-start" loading={status === "sending"}>
              Send request
            </Button>
          </Stack>
        </form>
      )}
    </Box>
  );
}
