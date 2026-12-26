import React from 'react'
import { FaPaperPlane } from 'react-icons/fa'

export default function SubmitBtn({ pending }: { pending: boolean }) {
    return (
        <button type="submit"
            className="group flex h-12 w-32 items-center justify-center gap-2 rounded-full bg-gray-900 text-white transition hover:scale-110 hover:bg-gray-950 focus-visible:scale-110 active:scale-105 disabled:scale-100 disabled:bg-gray-900/60 dark:bg-white/30 dark:disabled:bg-white/10"
            disabled={pending}
            aria-label={pending ? "Sending" : undefined}
        >{
                pending ? (
                    <div className="w-5 h-5 border-b-2 border-white rounded-full animate-spin"></div>
                ) : (
                    <>
                        Submit{" "}
                        <FaPaperPlane aria-hidden className="text-xs transition-all opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1" />{" "}
                    </>
                )}

        </button>
    )
}
