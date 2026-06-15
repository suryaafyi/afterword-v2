import { useState } from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
import { AuthProvider } from '../contexts/AuthContext';
import { VaultProvider } from '../contexts/VaultContext';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { NavBar } from '../components/layout/NavBar';
import { QuickAddSheet } from '../components/layout/QuickAddSheet';

// Pages
import SplashPage from '../pages/SplashPage';
import WelcomePage from '../pages/WelcomePage';
import RecipientsPage from '../pages/onboarding/RecipientsPage';
import AccountPage from '../pages/onboarding/AccountPage';
import AboutPage from '../pages/onboarding/AboutPage';
import TrustedPage from '../pages/onboarding/TrustedPage';
import OnboardingCheckinPage from '../pages/onboarding/CheckinPage';
import CompletePage from '../pages/onboarding/CompletePage';
import HomePage from '../pages/HomePage';
import LegacyPage from '../pages/legacy/LegacyPage';
import InterviewPage from '../pages/legacy/InterviewPage';
import InterviewResultPage from '../pages/legacy/InterviewResultPage';
import StoriesPage from '../pages/legacy/StoriesPage';
import MemoriesPage from '../pages/legacy/MemoriesPage';
import MemoryNewPage from '../pages/legacy/MemoryNewPage';
import MemoryDetailPage from '../pages/legacy/MemoryDetailPage';
import CapsulesPage from '../pages/legacy/CapsulesPage';
import CapsuleNewPage from '../pages/legacy/CapsuleNewPage';
import TimelinePage from '../pages/legacy/TimelinePage';
import LettersPage from '../pages/legacy/LettersPage';
import LetterComposerPage from '../pages/legacy/LetterComposerPage';
import StoryDetailPage from '../pages/legacy/StoryDetailPage';
import VaultPage from '../pages/vault/VaultPage';
import VaultCategoryPage from '../pages/vault/VaultCategoryPage';
import PeoplePage from '../pages/people/PeoplePage';
import PersonDetailPage from '../pages/people/PersonDetailPage';
import PersonPreviewPage from '../pages/people/PersonPreviewPage';
import CheckinPage from '../pages/CheckinPage';
import CheckinWarningPage from '../pages/CheckinWarningPage';
import SettingsPage from '../pages/SettingsPage';
import DeliverySettingsPage from '../pages/DeliverySettingsPage';
import SearchPage from '../pages/SearchPage';
import RecipientExperiencePage from '../pages/RecipientExperiencePage';
import CapsuleOpeningPage from '../pages/CapsuleOpeningPage';
import SealedCapsuleRecipientPage from '../pages/SealedCapsuleRecipientPage';
import CarePackageBuilderPage from '../pages/people/CarePackageBuilderPage';


function AppLayout() {
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  return (
    <div className="size-full relative overflow-hidden">
      <div className="size-full overflow-y-auto overflow-x-hidden pb-[68px] no-scrollbar">
        <Outlet />
      </div>
      <NavBar onPlusClick={() => setQuickAddOpen(true)} />
      <QuickAddSheet open={quickAddOpen} onClose={() => setQuickAddOpen(false)} />
    </div>
  );
}

const router = createBrowserRouter([
  { path: '/', element: <SplashPage /> },
  { path: '/welcome', element: <WelcomePage /> },
  { path: '/onboarding/recipients', element: <RecipientsPage /> },
  { path: '/onboarding/account', element: <AccountPage /> },
  { path: '/onboarding/about', element: <AboutPage /> },
  { path: '/onboarding/trusted', element: <TrustedPage /> },
  { path: '/onboarding/checkin', element: <OnboardingCheckinPage /> },
  { path: '/onboarding/complete', element: <CompletePage /> },
  { path: '/r/:token', element: <RecipientExperiencePage /> },
  { path: '/r/:token/capsule/:capsuleId', element: <CapsuleOpeningPage /> },
  { path: '/r/:token/sealed/:capsuleId', element: <SealedCapsuleRecipientPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/home', element: <HomePage /> },
          { path: '/legacy', element: <LegacyPage /> },
          { path: '/legacy/interview', element: <InterviewPage /> },
          { path: '/legacy/interview/result', element: <InterviewResultPage /> },
          { path: '/legacy/stories', element: <StoriesPage /> },
          { path: '/legacy/stories/:id', element: <StoryDetailPage /> },
          { path: '/legacy/memories', element: <MemoriesPage /> },
          { path: '/legacy/memories/new', element: <MemoryNewPage /> },
          { path: '/legacy/memories/:id', element: <MemoryDetailPage /> },
          { path: '/legacy/capsules', element: <CapsulesPage /> },
          { path: '/legacy/capsule/new', element: <CapsuleNewPage /> },
          { path: '/legacy/timeline', element: <TimelinePage /> },
          { path: '/legacy/letters', element: <LettersPage /> },
          { path: '/legacy/letters/:recipientId', element: <LetterComposerPage /> },
          { path: '/vault', element: <VaultPage /> },
          { path: '/vault/:category', element: <VaultCategoryPage /> },
          { path: '/people', element: <PeoplePage /> },
          { path: '/people/new', element: <PeoplePage /> },
          { path: '/people/:id', element: <PersonDetailPage /> },
          { path: '/people/:id/preview', element: <PersonPreviewPage /> },
          { path: '/people/:id/package', element: <CarePackageBuilderPage /> },
          { path: '/checkin', element: <CheckinPage /> },
          { path: '/checkin/warning', element: <CheckinWarningPage /> },
          { path: '/settings', element: <SettingsPage /> },
          { path: '/settings/delivery', element: <DeliverySettingsPage /> },
          { path: '/search', element: <SearchPage /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <VaultProvider>
        <div className="w-screen h-screen bg-canvas flex flex-row justify-center items-stretch overflow-hidden">
          {/* 390px mobile column */}
          <div className="w-full max-w-[390px] h-full relative flex-shrink-0 bg-canvas overflow-hidden">
            <RouterProvider router={router} />
          </div>

          {/* Desktop sidebar */}
          <div className="hidden lg:flex flex-col justify-center gap-4 pl-10 w-56 flex-shrink-0">
            <p className="font-scholar italic text-2xl text-night leading-none">Afterword</p>
            <p className="text-mid-grey text-sm leading-snug">A gift for the people you love.</p>
            <p className="text-mid-grey text-xs">Best experienced on mobile</p>
          </div>
        </div>
      </VaultProvider>
    </AuthProvider>
  );
}
