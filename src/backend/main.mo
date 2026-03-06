import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Category = {
    #socialMedia;
    #banking;
    #shopping;
    #email;
    #unknown;
    #other;
  };

  public type RiskLevel = {
    #safe;
    #suspicious;
    #malware;
  };

  public type RegistrationEntry = {
    serviceName : Text;
    category : Category;
    date : Time.Time;
    notes : Text;
    riskLevel : RiskLevel;
  };

  public type PhoneNumber = {
    tag : Text;
    number : Text;
    entries : [RegistrationEntry];
  };

  public type UserProfile = {
    name : Text;
    primaryPhoneNumber : Text;
    notes : Text;
  };

  public type UserData = {
    profile : ?UserProfile;
    phoneNumbers : [PhoneNumber];
  };

  let userData = Map.empty<Principal, UserData>();

  func getUserDataInternal(caller : Principal) : UserData {
    switch (userData.get(caller)) {
      case (null) {
        {
          profile = null;
          phoneNumbers = [];
        };
      };
      case (?data) { data };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    let currentData = getUserDataInternal(caller);
    let newData : UserData = {
      profile = ?profile;
      phoneNumbers = currentData.phoneNumbers;
    };
    userData.add(caller, newData);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };

    switch (userData.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?data) { data.profile };
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };

    switch (userData.get(user)) {
      case (null) { null };
      case (?data) { data.profile };
    };
  };

  public shared ({ caller }) func addPhoneNumber(tag : Text, number : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add phone numbers");
    };

    let currentData = getUserDataInternal(caller);
    let phoneNumber : PhoneNumber = {
      tag;
      number;
      entries = [];
    };

    let newPhoneNumbers = currentData.phoneNumbers.concat([phoneNumber]);
    let newData : UserData = {
      profile = currentData.profile;
      phoneNumbers = newPhoneNumbers;
    };
    userData.add(caller, newData);
  };

  public shared ({ caller }) func deletePhoneNumber(tag : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete phone numbers");
    };

    let currentData = getUserDataInternal(caller);
    let filteredPhoneNumbers = currentData.phoneNumbers.filter(
      func(pn) { pn.tag != tag }
    );
    let newData : UserData = {
      profile = currentData.profile;
      phoneNumbers = filteredPhoneNumbers;
    };
    userData.add(caller, newData);
  };

  public shared ({ caller }) func addRegistrationEntry(
    phoneTag : Text,
    entry : RegistrationEntry,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add registration entries");
    };

    let currentData = getUserDataInternal(caller);
    let updatedPhoneNumbers = currentData.phoneNumbers.map(
      func(pn) {
        if (pn.tag == phoneTag) {
          {
            tag = pn.tag;
            number = pn.number;
            entries = pn.entries.concat([entry]);
          };
        } else {
          pn;
        };
      }
    );
    let newData : UserData = {
      profile = currentData.profile;
      phoneNumbers = updatedPhoneNumbers;
    };
    userData.add(caller, newData);
  };

  public query ({ caller }) func getPhoneNumbers() : async [PhoneNumber] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access phone numbers");
    };

    switch (userData.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?data) { data.phoneNumbers };
    };
  };

  public query ({ caller }) func getEntriesForPhone(tag : Text) : async [RegistrationEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access registration entries");
    };

    switch (userData.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?data) {
        let phoneOpt = data.phoneNumbers.find(
          func(pn) { pn.tag == tag }
        );
        switch (phoneOpt) {
          case (null) { Runtime.trap("Phone number not found") };
          case (?phone) { phone.entries };
        };
      };
    };
  };

  public query ({ caller }) func getEntriesByRisk(
    tag : Text,
    riskLevel : RiskLevel,
  ) : async [RegistrationEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access registration entries");
    };

    switch (userData.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?data) {
        let phoneOpt = data.phoneNumbers.find(
          func(pn) { pn.tag == tag }
        );
        switch (phoneOpt) {
          case (null) { Runtime.trap("Phone number not found") };
          case (?phone) {
            phone.entries.filter(
              func(entry) { entry.riskLevel == riskLevel }
            );
          };
        };
      };
    };
  };
};
