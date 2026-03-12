"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { useAuth, UserButton, PricingTable } from "@clerk/nextjs";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import Link from "next/link";

export default function ConsultationForm() {}
