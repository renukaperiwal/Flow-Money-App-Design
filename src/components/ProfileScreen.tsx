import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Lock,
  Fingerprint,
  Bell,
  DollarSign,
  HelpCircle,
  FileText,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { BottomNav } from './ui/BottomNav';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ProfileScreenProps {
  userData: {
    name: string;
    email: string;
    profilePicture: string;
  };
  onNavigate: (screen: any) => void;
  onLogout: () => void;
  onUpdateUser: (userData: any) => void;
}

export function ProfileScreen({ userData, onNavigate, onLogout, onUpdateUser }: ProfileScreenProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [notificationsDialogOpen, setNotificationsDialogOpen] = useState(false);
  const [currencyDialogOpen, setCurrencyDialogOpen] = useState(false);

  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [currency, setCurrency] = useState('USD');

  const handleSaveProfile = () => {
    onUpdateUser({ ...userData, name });
    setEditDialogOpen(false);
  };

  const handleSaveEmail = () => {
    onUpdateUser({ ...userData, email });
    setEmailDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-3">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-gray-900">Profile</h2>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-5 space-y-4">
        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#0D7C7C] flex items-center justify-center">
                <User className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">{userData.name}</h3>
                <p className="text-gray-600">{userData.email}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Account Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="rounded-2xl border-gray-200 bg-white overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h3 className="text-gray-900">Account Settings</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <SettingsItem
                icon={<User className="w-5 h-5" />}
                label="Edit Profile"
                onClick={() => setEditDialogOpen(true)}
              />
              <SettingsItem
                icon={<Mail className="w-5 h-5" />}
                label="Change Email"
                onClick={() => setEmailDialogOpen(true)}
              />
            </div>
          </Card>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="rounded-2xl border-gray-200 bg-white overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h3 className="text-gray-900">Security</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <SettingsItem
                icon={<Lock className="w-5 h-5" />}
                label="Change Password"
                onClick={() => setPasswordDialogOpen(true)}
              />
              <SettingsItemWithToggle
                icon={<Fingerprint className="w-5 h-5" />}
                label="Enable Biometrics"
                checked={biometricsEnabled}
                onCheckedChange={setBiometricsEnabled}
              />
            </div>
          </Card>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="rounded-2xl border-gray-200 bg-white overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h3 className="text-gray-900">Preferences</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <SettingsItem
                icon={<Bell className="w-5 h-5" />}
                label="Notification Settings"
                onClick={() => setNotificationsDialogOpen(true)}
              />
              <SettingsItem
                icon={<DollarSign className="w-5 h-5" />}
                label="Currency"
                onClick={() => setCurrencyDialogOpen(true)}
                subtitle={currency}
              />
            </div>
          </Card>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="rounded-2xl border-gray-200 bg-white overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h3 className="text-gray-900">Support</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <SettingsItem
                icon={<HelpCircle className="w-5 h-5" />}
                label="Help & FAQ"
                onClick={() => alert('Help & FAQ coming soon!')}
              />
              <SettingsItem
                icon={<FileText className="w-5 h-5" />}
                label="Privacy & Terms"
                onClick={() => alert('Privacy & Terms coming soon!')}
              />
            </div>
          </Card>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="pt-2"
        >
          <Button
            onClick={onLogout}
            className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11 gap-2"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </Button>
        </motion.div>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Update your profile information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>
            <Button
              onClick={handleSaveProfile}
              className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
            >
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Change Email Dialog */}
      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Change Email</DialogTitle>
            <DialogDescription>Update your email address</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="new-email">New Email</Label>
              <Input
                id="new-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>
            <Button
              onClick={handleSaveEmail}
              className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
            >
              Update Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Change Password Dialog */}
      <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>Update your password</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                className="h-11 rounded-xl"
              />
            </div>
            <Button
              onClick={() => {
                alert('Password updated successfully!');
                setPasswordDialogOpen(false);
              }}
              className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
            >
              Update Password
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Notifications Dialog */}
      <Dialog open={notificationsDialogOpen} onOpenChange={setNotificationsDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Notification Settings</DialogTitle>
            <DialogDescription>Manage your notification preferences</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <Label>Transaction Alerts</Label>
              <Switch defaultChecked className="data-[state=checked]:bg-[#0D7C7C]" />
            </div>
            <div className="flex items-center justify-between">
              <Label>Budget Warnings</Label>
              <Switch defaultChecked className="data-[state=checked]:bg-[#0D7C7C]" />
            </div>
            <div className="flex items-center justify-between">
              <Label>Monthly Reports</Label>
              <Switch className="data-[state=checked]:bg-[#0D7C7C]" />
            </div>
            <Button
              onClick={() => setNotificationsDialogOpen(false)}
              className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Currency Dialog */}
      <Dialog open={currencyDialogOpen} onOpenChange={setCurrencyDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Change Currency</DialogTitle>
            <DialogDescription>Select your preferred currency</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={() => setCurrencyDialogOpen(false)}
              className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
            >
              Save Currency
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bottom Navigation */}
      <BottomNav activeTab="profile" onNavigate={onNavigate} />
    </div>
  );
}

interface SettingsItemProps {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  onClick: () => void;
}

function SettingsItem({ icon, label, subtitle, onClick }: SettingsItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full px-5 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="text-gray-700">{icon}</div>
        <span className="text-gray-900">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {subtitle && <span className="text-gray-600">{subtitle}</span>}
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </div>
    </button>
  );
}

interface SettingsItemWithToggleProps {
  icon: React.ReactNode;
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function SettingsItemWithToggle({ icon, label, checked, onCheckedChange }: SettingsItemWithToggleProps) {
  return (
    <div className="px-5 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="text-gray-700">{icon}</div>
        <span className="text-gray-900">{label}</span>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-[#0D7C7C]"
      />
    </div>
  );
}
