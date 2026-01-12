import { Button } from '@/components/ui/button';
import { GoogleIcon, GitHubIcon, LoaderIcon } from './icons';
import { useAuthStore } from '@/stores/authStore';

export function OAuthButtons() {
  const { signInWithOAuth, isLoading } = useAuthStore();

  const handleGoogleLogin = async () => {
    await signInWithOAuth('google');
  };

  const handleGitHubLogin = async () => {
    await signInWithOAuth('github');
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <Button variant="outline" type="button" disabled={isLoading} onClick={handleGoogleLogin}>
        {isLoading ? (
          <LoaderIcon className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <GoogleIcon className="mr-2 h-4 w-4" />
        )}
        Google
      </Button>
      <Button variant="outline" type="button" disabled={isLoading} onClick={handleGitHubLogin}>
        {isLoading ? (
          <LoaderIcon className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <GitHubIcon className="mr-2 h-4 w-4" />
        )}
        GitHub
      </Button>
    </div>
  );
}
