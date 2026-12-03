import React, { useState } from 'react';
import { Role, Student, GiftItem, WeeklyGoal } from './types';
import { INITIAL_STUDENTS, INITIAL_WEEKLY_GOAL } from './data/mockData';
import { Navbar } from './components/Navbar';
import { RoleDemoModal } from './components/RoleDemoModal';
import { StudentHome } from './components/StudentHome';
import { AIChat } from './components/AIChat';
import { ThinkingJournal } from './components/ThinkingJournal';
import { LeaderboardShop } from './components/LeaderboardShop';
import { TeacherDashboard } from './components/TeacherDashboard';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('student');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<Student>(INITIAL_STUDENTS[0]);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [weeklyGoal, setWeeklyGoal] = useState<WeeklyGoal>(INITIAL_WEEKLY_GOAL);

  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [initialPrompt, setInitialPrompt] = useState<string>('');
  const [initialSubject, setInitialSubject] = useState<string>('Toán học');

  const setRoleAndTab = (role: Role, tab: string) => {
    setCurrentRole(role);
    setActiveTab(tab);
  };

  const handleUpdateChestnuts = (added: number) => {
    setCurrentUser(prev => ({
      ...prev,
      chestnuts: prev.chestnuts + added,
      points: prev.points + added * 5,
      submittedStepsCount: prev.submittedStepsCount + 1,
    }));

    setWeeklyGoal(prev => ({
      ...prev,
      current: Math.min(prev.target, prev.current + 1),
    }));

    // Update in students list as well
    setStudents(prev =>
      prev.map(s =>
        s.id === currentUser.id
          ? {
              ...s,
              chestnuts: s.chestnuts + added,
              points: s.points + added * 5,
              submittedStepsCount: s.submittedStepsCount + 1,
            }
          : s
      )
    );
  };

  const handleRedeemGift = (gift: GiftItem) => {
    setCurrentUser(prev => ({
      ...prev,
      chestnuts: prev.chestnuts - gift.cost,
    }));

    setStudents(prev =>
      prev.map(s =>
        s.id === currentUser.id
          ? {
              ...s,
              chestnuts: s.chestnuts - gift.cost,
            }
          : s
      )
    );
  };

  const handleUpdateStudentNotes = (studentId: string, newNotes: string) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === studentId
          ? {
              ...s,
              notes: newNotes,
            }
          : s
      )
    );
  };

  const handleSelectQuestion = (promptText: string, subjectName: string) => {
    setInitialPrompt(promptText);
    setInitialSubject(subjectName);
  };

  return (
    <div className="min-h-screen bg-blue-50/40 text-blue-950 font-sans flex flex-col selection:bg-amber-400 selection:text-blue-950">
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentRole === 'student' ? (
          <>
            {activeTab === 'home' && (
              <StudentHome
                currentUser={currentUser}
                weeklyGoal={weeklyGoal}
                onSelectQuestion={handleSelectQuestion}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'chat' && (
              <AIChat
                currentUser={currentUser}
                onUpdateChestnuts={handleUpdateChestnuts}
                initialPrompt={initialPrompt}
                initialSubject={initialSubject}
              />
            )}
            {activeTab === 'journal' && (
              <ThinkingJournal
                currentUser={currentUser}
                weeklyGoal={weeklyGoal}
              />
            )}
            {activeTab === 'leaderboard' && (
              <LeaderboardShop
                currentUser={currentUser}
                onRedeemGift={handleRedeemGift}
              />
            )}
          </>
        ) : (
          <>
            {activeTab === 'teacher_dashboard' && (
              <TeacherDashboard
                students={students}
                onUpdateStudentNotes={handleUpdateStudentNotes}
              />
            )}
          </>
        )}
      </main>

      <RoleDemoModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        currentRole={currentRole}
        setRoleAndTab={setRoleAndTab}
      />
    </div>
  );
}
