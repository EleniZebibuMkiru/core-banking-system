DELIMITER $$
CREATE PROCEDURE sp_RegisterClientFull(
  IN p_Name VARCHAR(255),
  IN p_DOB DATE,
  IN p_TypeId INT,
  IN p_Address TEXT,
  IN p_Phone VARCHAR(64),
  IN p_Email VARCHAR(255),
  IN p_Category VARCHAR(100),
  IN p_Branch VARCHAR(100),
  IN p_Status VARCHAR(50),
  IN p_FirstName VARCHAR(100),
  IN p_MiddleName VARCHAR(100),
  IN p_LastName VARCHAR(100),
  IN p_Gender VARCHAR(20),
  IN p_OrgName VARCHAR(255),
  IN p_TIN VARCHAR(100)
)
proc:BEGIN
  DECLARE v_NewClientId INT DEFAULT NULL;
  DECLARE v_normPhone VARCHAR(64) DEFAULT '';

  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    SELECT 0 AS success, 'Database error during registration.' AS message;
  END;

  SET v_normPhone = REGEXP_REPLACE(IFNULL(p_Phone,''), '[^0-9]', '');
  IF v_normPhone <> '' AND EXISTS(
    SELECT 1 FROM clients WHERE REGEXP_REPLACE(IFNULL(Phone,''),'[^0-9]','') = v_normPhone
  ) THEN
    SELECT 0 AS success, 'Phone number already registered.' AS message;
    LEAVE proc;
  END IF;

  START TRANSACTION;

  INSERT INTO clients (Name, TypeId, Address, Phone, Email, Category, Branch, Status)
  VALUES (p_Name, p_TypeId, p_Address, p_Phone, p_Email, p_Category, p_Branch, p_Status);

  SET v_NewClientId = LAST_INSERT_ID();

  IF p_Category = 'Individual' THEN
    INSERT INTO individual_clients (ClientId, FirstName, MiddleName, LastName, Gender, DateOfBirth)
    VALUES (v_NewClientId, p_FirstName, p_MiddleName, p_LastName, p_Gender, p_DOB);
  ELSE
    INSERT INTO non_individual_clients (ClientId, OrganizationName, TINNumber, RegistrationDate)
    VALUES (v_NewClientId, p_OrgName, p_TIN, p_DOB);
  END IF;

  COMMIT;

  SELECT 1 AS success, 'Client registered successfully.' AS message, v_NewClientId AS ClientId;
END$$
DELIMITER ;
