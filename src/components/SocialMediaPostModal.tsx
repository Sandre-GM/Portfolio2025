import React, { useState, useEffect } from "react";
import { TranslatedSocialMediaPost } from "../types";
import ModalCloseButton from "./project-modal/ModalCloseButton";
import { Loader2 } from "lucide-react";

interface SocialMediaPostModalProps {
  post: TranslatedSocialMediaPost;
  onClose: () => void;
}

const SocialMediaPostModal: React.FC<SocialMediaPostModalProps> = ({
  post,
  onClose,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const getLargeImageUrl = (url: string): string => {
    const regex = /\/(\d+)\/(\d+)$/;
    const match = url.match(regex);

    if (match && match[1] && match[2]) {
      const width = parseInt(match[1], 10);
      const height = parseInt(match[2], 10);

      // Request a high-resolution image around 1200px wide for the modal view.
      const targetWidth = 1200;
      const newWidth = Math.min(width * 2, targetWidth);
      const newHeight = Math.round(newWidth * (height / width));

      return url.replace(regex, `/${newWidth}/${newHeight}`);
    }

    // Fallback to original URL if it doesn't match the expected pattern
    return url;
  };

  const largeImageUrl = getLargeImageUrl(post.imageUrl);

  useEffect(() => {
    setIsLoading(true);
  }, [post.id]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-post-title"
    >
      <div
        className="relative bg-transparent rounded-lg w-full max-w-4xl animate-modal-enter flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 -right-2 md:-right-10 z-10">
          <ModalCloseButton onClick={onClose} />
        </div>

        <div className="relative w-full h-full flex justify-center items-center min-h-[50vh]">
          {isLoading && (
            <div className="absolute inset-0 flex justify-center items-center">
              <Loader2 className="animate-spin h-10 w-10 text-white" />
            </div>
          )}
          <figure
            className={`w-full transition-opacity duration-500 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
          >
            <img
              src={largeImageUrl}
              alt={post.title}
              className="max-h-[85vh] w-auto h-auto object-contain rounded-lg shadow-2xl mx-auto"
              onLoad={() => setIsLoading(false)}
            />
            <figcaption
              id="social-post-title"
              className="text-white text-center mt-4 text-lg font-medium drop-shadow-md"
            >
              {post.title}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaPostModal;
