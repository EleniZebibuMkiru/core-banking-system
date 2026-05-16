DELIMITER $$
CREATE PROCEDURE sp_UpdateClient(
  IN p_ClientId INT,
  IN p_Name VARCHAR(255),
  IN p_Phone VARCHAR(64),
  IN p_Email VARCHAR(255),
  IN p_Address TEXT,
  IN p_Category VARCHAR(100),
  IN p_Branch VARCHAR(100),
  IN p_Status VARCHAR(50)
)
BEGIN
  DECLARE v_exists INT DEFAULT 0;

  SELECT COUNT(*) INTO v_exists FROM clients WHERE ClientId = p_ClientId;

  IF v_exists = 0 THEN
    SELECT 0 AS success, 'Client not found.' AS message;
  ELSE
    UPDATE clients
    SET
      Name     = COALESCE(p_Name, Name),
      Phone    = COALESCE(p_Phone, Phone),
      Email    = COALESCE(p_Email, Email),
      Address  = COALESCE(p_Address, Address),
      Category = COALESCE(p_Category, Category),
      Branch   = COALESCE(p_Branch, Branch),
      Status   = COALESCE(p_Status, Status)
    WHERE ClientId = p_ClientId;

    SELECT 1 AS success, 'Client updated successfully.' AS message;
  END IF;
END$$
DELIMITER ;
