import React, { forwardRef } from "react";
import { HeadMetaData } from "./HeadMetaData";
import { Header } from "./Header";
import { cn } from "@/lib/utils";

type PageContainerProps = {
    withHeader?: boolean;
    title?: string
    withFooter?: boolean;
};

export const PageContainer = forwardRef<
    HTMLElement,
    React.HTMLAttributes<HTMLElement> & PageContainerProps
>(
    (
        { className, children, withHeader = true, withFooter = true, ...props },
        ref,
    ) => {
        return (
            <div className="h-full w-full">
                <HeadMetaData title={props.title} />
                {withHeader && <Header />}
                <main ref={ref} className={cn("flex flex-col", className)} {...props}>
                    {children}
                </main>
                {withFooter && (
                    <footer className="flex min-h-16 border-t-2 p-4">
                        <p className="w-full text-center text-muted-foreground">
                            © 2024 Fanattic. All rights reserved
                        </p>
                    </footer>
                )}
            </div>
        );
    },
);

PageContainer.displayName = "PageContainer";