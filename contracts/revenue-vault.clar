;; Rightune Revenue Vault Contract
;; Contract for securely holding and disbursing royalties from streaming, licensing, and subscriptions

(define-data-var admin principal tx-sender)

;; Royalty balance tracking for contributors
(define-map balances principal uint)

;; Total contract inflow tracking
(define-data-var total-inflow uint u0)

;; Supported payers (e.g., streaming platforms, licensees)
(define-map authorized-payers principal bool)

;; Error codes
(define-constant ERR-NOT-AUTHORIZED u100)
(define-constant ERR-NOT-ADMIN u101)
(define-constant ERR-NO-BALANCE u102)
(define-constant ERR-ALREADY-AUTHORIZED u103)
(define-constant ERR-NOT-FOUND u104)

;; Check if tx-sender is admin
(define-private (is-admin)
  (is-eq tx-sender (var-get admin)))

;; Admin: add an authorized payer (e.g., streaming service)
(define-public (add-authorized-payer (payer principal))
  (begin
    (asserts! (is-admin) (err ERR-NOT-ADMIN))
    (asserts! (is-none (map-get? authorized-payers payer)) (err ERR-ALREADY-AUTHORIZED))
    (map-set authorized-payers payer true)
    (ok true)))

;; Admin: remove an authorized payer
(define-public (remove-authorized-payer (payer principal))
  (begin
    (asserts! (is-admin) (err ERR-NOT-ADMIN))
    (asserts! (is-some (map-get? authorized-payers payer)) (err ERR-NOT-FOUND))
    (map-delete authorized-payers payer)
    (ok true)))

;; Payer: deposit royalties to multiple recipients
(define-public (deposit (recipients (list 200 principal)) (amounts (list 200 uint)))
  (begin
    (asserts! (is-eq (len recipients) (len amounts)) (err u105))
    (asserts! (is-some (map-get? authorized-payers tx-sender)) (err ERR-NOT-AUTHORIZED))
    (var-set total-inflow (+ (var-get total-inflow) (fold amounts u0 (+))))
    (map
      (lambda (entry)
        (let ((recipient (get 0 entry)) (amt (get 1 entry)))
          (let ((current (default-to u0 (map-get? balances recipient))))
            (map-set balances recipient (+ current amt)))))
      (zip recipients amounts))
    (ok true)))

;; Contributor: withdraw available royalties
(define-public (withdraw)
  (let ((balance (default-to u0 (map-get? balances tx-sender))))
    (begin
      (asserts! (> balance u0) (err ERR-NO-BALANCE))
      (map-set balances tx-sender u0)
      (ok balance))))

;; Read-only: get contributor's balance
(define-read-only (get-balance (contributor principal))
  (default-to u0 (map-get? balances contributor)))

;; Read-only: check if a payer is authorized
(define-read-only (is-authorized-payer (payer principal))
  (default-to false (map-get? authorized-payers payer)))

;; Read-only: get total inflow to vault
(define-read-only (get-total-inflow)
  (var-get total-inflow))

;; Admin: transfer control of the vault
(define-public (transfer-admin (new-admin principal))
  (begin
    (asserts! (is-admin) (err ERR-NOT-ADMIN))
    (var-set admin new-admin)
    (ok true)))
