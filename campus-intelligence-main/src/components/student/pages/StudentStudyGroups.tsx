import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Search, MessageCircle, Calendar } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { useToast } from "@/hooks/use-toast";
import { CreateStudyGroupDialog } from "../CreateStudyGroupDialog";
import { StudyGroupChat } from "../StudyGroupChat";

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  semester: string;
  branch: string;
  max_members: number;
  created_at: string;
  member_count: number;
  is_member: boolean;
}

export function StudentStudyGroups() {
  const [myGroups, setMyGroups] = useState<StudyGroup[]>([]);
  const [availableGroups, setAvailableGroups] = useState<StudyGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);
  const [loading, setLoading] = useState(true);
  const { user, profile } = useUserRole();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchStudyGroups();
    }
  }, [user]);

  const fetchStudyGroups = async () => {
    if (!user) return;

    setLoading(true);

    try {
      // Fetch all study groups (visible to all students)
      const { data: groups, error: groupsError } = await supabase
        .from('study_groups')
        .select('id, name, description, semester, branch, max_members, created_at');

      if (groupsError) throw groupsError;

      // Fetch user's memberships
      const { data: memberships, error: membershipError } = await supabase
        .from('study_group_members')
        .select('group_id')
        .eq('user_id', user.id);

      if (membershipError) throw membershipError;

      const membershipSet = new Set(memberships.map(m => m.group_id));

      // Get member counts for each group
      const groupsWithCounts = await Promise.all(
        groups.map(async (group) => {
          const { count } = await supabase
            .from('study_group_members')
            .select('*', { count: 'exact', head: true })
            .eq('group_id', group.id);

          return {
            ...group,
            member_count: count || 0,
            is_member: membershipSet.has(group.id)
          };
        })
      );

      // Separate into my groups and available groups
      const myGroupsList = groupsWithCounts.filter(g => g.is_member);
      const availableGroupsList = groupsWithCounts.filter(g => !g.is_member);

      setMyGroups(myGroupsList);
      setAvailableGroups(availableGroupsList);

    } catch (error) {
      console.error('Error fetching study groups:', error);
      toast({
        title: "Error",
        description: "Failed to load study groups",
        variant: "destructive"
      });
    }

    setLoading(false);
  };

  const joinGroup = async (groupId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('study_group_members')
        .insert({
          group_id: groupId,
          user_id: user.id,
          role: 'member'
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Joined study group successfully!"
      });

      fetchStudyGroups();

    } catch (error) {
      console.error('Error joining group:', error);
      toast({
        title: "Error",
        description: "Failed to join study group",
        variant: "destructive"
      });
    }
  };

  const openGroupChat = (group: StudyGroup) => {
    setSelectedGroup(group);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">Loading study groups...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Study Groups</h1>
          <p className="text-muted-foreground">Join study groups and collaborate with your classmates.</p>
        </div>
        <CreateStudyGroupDialog onGroupCreated={fetchStudyGroups} />
      </div>

      {/* Study Group Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">{myGroups.length}</p>
                <p className="text-sm text-muted-foreground">My Groups</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Search className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-2xl font-bold">{availableGroups.length}</p>
                <p className="text-sm text-muted-foreground">Available Groups</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-success" />
              <div>
                <p className="text-2xl font-bold">{myGroups.reduce((sum, g) => sum + g.member_count, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-warning" />
              <div>
                <p className="text-2xl font-bold">{profile?.semester || '-'}</p>
                <p className="text-sm text-muted-foreground">Your Semester</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Study Groups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              My Study Groups
            </CardTitle>
            <CardDescription>Groups you're currently part of</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {myGroups.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                You haven't joined any study groups yet.
              </p>
            ) : (
              myGroups.map((group) => (
                <div key={group.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{group.name}</h4>
                      <p className="text-sm text-muted-foreground">{group.branch} - {group.semester}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{group.member_count} members</Badge>
                    </div>
                  </div>
                  {group.description && (
                    <p className="text-sm text-muted-foreground">{group.description}</p>
                  )}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => openGroupChat(group)}
                    >
                      Open Chat
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Available Groups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Available Study Groups
            </CardTitle>
            <CardDescription>Discover and join new study groups in your semester</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableGroups.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No available study groups for your semester. Create one!
              </p>
            ) : (
              availableGroups.map((group) => (
                <div key={group.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{group.name}</h4>
                      <p className="text-sm text-muted-foreground">{group.branch} - {group.semester}</p>
                    </div>
                    <Badge variant="outline">
                      {group.member_count}/{group.max_members} members
                    </Badge>
                  </div>
                  {group.description && (
                    <p className="text-sm text-muted-foreground">{group.description}</p>
                  )}
                  <div className="flex gap-2">
                    <Button 
                      size="sm"
                      onClick={() => joinGroup(group.id)}
                      disabled={group.member_count >= group.max_members}
                    >
                      {group.member_count >= group.max_members ? 'Full' : 'Join Group'}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Study Group Chat Modal */}
      {selectedGroup && (
        <StudyGroupChat 
          group={selectedGroup} 
          onClose={() => setSelectedGroup(null)} 
        />
      )}
    </div>
  );
}