import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Debug "mo:base/Debug";

persistent actor Civisual {

  // =========================
  // TYPES
  // =========================

  public type UserRole = { #admin; #user; #guest };
  
  public type UserProfile = {
    name : Text;
    role : UserRole;
    joinedAt : Int;
  };

  // =========================
  // STATE (must be transient)
  // =========================

  private transient var userProfiles =
    HashMap.HashMap<Principal, UserProfile>(
      0,
      Principal.equal,
      Principal.hash
    );

  // =========================
  // INIT
  // =========================

  public shared ({ caller }) func init() : async () {
    Debug.print("Init: " # Principal.toText(caller));
  };

  // =========================
  // FUNCTIONS
  // =========================

  public query ({ caller }) func getCallerUserProfile() : async (?UserProfile) {
    userProfiles.get(caller)
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.put(caller, profile);
  };
}
