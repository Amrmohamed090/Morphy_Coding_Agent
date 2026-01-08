import { ShieldAlertIcon } from "lucide-react"
 import { Item, 
    ItemActions, 
    ItemContent, 
    ItemDescription, 
    ItemMedia, 
    ItemTitle} 
    from "@/components/ui/item";
import { SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button"
    export const UnauthenticatedView = () => {
        return (
            <div className="flex item-center justify-center h-screen bg-background">
                <div className="w-full max-w-lg bg-muted">
                    <Item variant="outline">
                        <ItemMedia variant="icon">
                            <ShieldAlertIcon/>
                        </ItemMedia>
                        <ItemContent>
                            <ItemTitle>Unathorized Access </ItemTitle>
                                <ItemDescription>
                                    You are not authorized to access this recources
                                </ItemDescription>
                        </ItemContent>
                        <ItemActions>

                            <SignInButton>
                                <Button variant="outline" size="sm">
                                    Sign in
                                </Button>
                            </SignInButton>
                        </ItemActions>
                    </Item>                    
                </div>
            </div>
        )
    }