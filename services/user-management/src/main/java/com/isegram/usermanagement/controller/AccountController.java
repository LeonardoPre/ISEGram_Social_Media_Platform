package com.isegram.usermanagement.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.isegram.usermanagement.entity.Account;
import com.isegram.usermanagement.response.AccountResponse;
import com.isegram.usermanagement.service.AccountService;

import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;

@RestController
public class AccountController {

    @Autowired
    private AccountService accountService;

    // Live check

    @GetMapping("/")
    public String checkServiceStatus() {
        return "User Management Service is live!";
    }

    // Get all accounts

    @GetMapping("/accounts")
    public ResponseEntity<List<AccountResponse>> getAccounts() {

        List<AccountResponse> accountsResponse = accountService.getAccounts();

        return ResponseEntity.status(HttpStatus.OK).body(accountsResponse);
    }

    // Get a single account by ID

    @GetMapping("/accounts/{id}")
    public ResponseEntity<AccountResponse> getAccountById(@PathVariable("id") int id) {

        Optional<AccountResponse> accountResponse = accountService.getAccountById(id);

        return accountResponse
                .map(response -> ResponseEntity.ok().body(response))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Get a single account by email

    @GetMapping("/accounts/by-email")
    public ResponseEntity<AccountResponse> getAccountByEmail(@RequestParam("email") String email) {

        Optional<AccountResponse> accountResponse = accountService.getAccountByEmail(email);

        return accountResponse.map(response -> ResponseEntity.ok().body(response))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // Get a single account by username (for activity pub)
    @GetMapping("/accounts/username/{username}")
    public ResponseEntity<AccountResponse> getAccountByUsername(@PathVariable String username) {
        Optional<AccountResponse> account = accountService.getAccountByUsername(username);
        return account.map(ResponseEntity::ok)
                      .orElseGet(() -> ResponseEntity.notFound().build());
    }
    // ...

    // Create an account

    @PostMapping("/accounts")
    public ResponseEntity<AccountResponse> createAccount(@Valid @RequestBody Account newAccount) {

        AccountResponse createdAccount = accountService.createAccount(newAccount);

        return ResponseEntity.status(HttpStatus.CREATED).body(createdAccount);
    }

    // Update an account by ID

    @PutMapping("/accounts/{id}")
    public ResponseEntity<AccountResponse> updateAccountById(
            @Valid @RequestBody Account accountDetails,
            @PathVariable int id) {

        try {
            AccountResponse updatedAccount = accountService.updateAccountById(id, accountDetails);
            return ResponseEntity.ok(updatedAccount);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete a single account by ID

    @DeleteMapping("/accounts/{id}")
    public ResponseEntity<String> deleteAccountById(@PathVariable("id") int id) {
        try {
            accountService.deleteAccountById(id);
            return ResponseEntity.status(HttpStatus.OK).body("Account successfully deleted!");
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }
    }

}
