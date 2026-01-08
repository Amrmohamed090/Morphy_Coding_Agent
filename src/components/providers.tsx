"use client";
import { ClerkProvider, SignInButton, SignOutButton, SignUpButton, useAuth, UserButton } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";

import { Authenticated, AuthLoading, ConvexReactClient, Unauthenticated } from "convex/react";
import { ThemeProvider } from "./theme-provider";
import { UnauthenticatedView } from "@/features/auth/unauthenticated-view";
import { AuthLoadingView } from "@/features/auth/auth-loading-view";
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export const Providers = ({ children }: { children: React.ReactNode}) => {
    return (
        <ClerkProvider>

            <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
                          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            disableTransitionOnChange
          >  
                <Authenticated>
                    <UserButton />
                    <SignOutButton/>
                    {children}
                </Authenticated>
                <Unauthenticated>
                    <UnauthenticatedView />
                    
                </Unauthenticated>
                <AuthLoading>
                    <AuthLoadingView />
                </AuthLoading>
            </ThemeProvider>

            </ConvexProviderWithClerk>
        </ClerkProvider>
    )
};