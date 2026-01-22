/**
 * Frontend Project Main Script
 * Handles: Table Sorting, Accordion, Nested Modals, Form Validation
 */

$(document).ready(function() {
    'use strict';

    // Cache common DOM elements
    const $body = $('body');

    // 1. DATA TABLE SORTING
    
    /**
     * Sorts table rows 
     * Toggles between ascending and descending.
     */
    $('th[data-sort]').on('click', function() {
        const $th = $(this);
        const $table = $th.parents('table');
        const $tbody = $table.find('tbody');
        const rows = $tbody.find('tr').toArray();
        const index = $th.index();
        const type = $th.data('sort'); // 'string', 'number', etc.
        
        // Determine sort order (toggle)
        let order = $th.data('order') || 'asc';
        
        // Update UI icons (visual feedback)
        $table.find('th .sort-icon').text('↕'); // Reset all
        $th.find('.sort-icon').text(order === 'asc' ? '↑' : '↓');

        // Sort Logic
        rows.sort(function(a, b) {
            const valA = $(a).find('td').eq(index).text().trim();
            const valB = $(b).find('td').eq(index).text().trim();

            if (type === 'number') {
                return order === 'asc' ? valA - valB : valB - valA;
            } else {
                // String sort
                return order === 'asc' 
                    ? valA.localeCompare(valB) 
                    : valB.localeCompare(valA);
            }
        });

        // Toggle order for next click
        $th.data('order', order === 'asc' ? 'desc' : 'asc');

        // Append sorted rows back to tbody
        $.each(rows, function(i, row) {
            $tbody.append(row);
        });
    });

    // 2. ACCORDION

    $('.accordion-header').on('click', function() {
        const $header = $(this);
        const $content = $('#' + $header.attr('aria-controls'));
        const isExpanded = $header.attr('aria-expanded') === 'true';

        // Here we implement "one open at a time" behavior
        $('.accordion-header').attr('aria-expanded', 'false');
        $('.accordion-content').slideUp(200).attr('aria-hidden', 'true');

        if (!isExpanded) {
            // Open clicked section
            $header.attr('aria-expanded', 'true');
            $content.slideDown(200).attr('aria-hidden', 'false');
        }
    });

    // 3. NESTED MODALS

    /**
     * Opens a modal by ID.
     * Adds body class to prevent background scrolling.
     */
    function openModal(modalId) {
        $(modalId).fadeIn(200).css('display', 'flex').attr('aria-hidden', 'false');
        $body.addClass('modal-open');
    }

    /**
     * Closes a modal by ID.
     * Removes body class only if no other modals are open.
     */
    function closeModal(modalId) {
        $(modalId).fadeOut(200, function() {
            $(this).attr('aria-hidden', 'true');
            
            // Check if any other modals are still visible
            if ($('.modal-overlay:visible').length === 0) {
                $body.removeClass('modal-open');
            }
        });
    }

    // Trigger: Open Primary Modal
    $('#btnOpenPrimary').on('click', function() {
        openModal('#modalPrimary');
    });

    // Trigger: Open Secondary Modal (Nested)
    $('#btnOpenSecondary').on('click', function() {
        openModal('#modalSecondary');
    });

    // Trigger: Close Modal (Buttons)
    $('.modal-close').on('click', function() {
        const targetId = '#' + $(this).data('target');
        closeModal(targetId);
    });

    // Trigger: Close Modal (Click Outside)
    $('.modal-overlay').on('click', function(e) {
        if ($(e.target).hasClass('modal-overlay')) {
            closeModal('#' + $(this).attr('id'));
        }
    });

    // 4. FORM VALIDATION

    /**
     * Validates form inputs before submission.
     */
    $('#nestedForm').on('submit', function(e) {
        e.preventDefault(); // Stop actual submission for demo
        
        let isValid = true;
        
        // Reset previous errors
        $('.form-group').removeClass('has-error');

        // Validate Username (Required)
        const $username = $('#username');
        if ($username.val().trim() === '') {
            $username.closest('.form-group').addClass('has-error');
            isValid = false;
        }

        // Validate Email (Required + Format)
        const $email = $('#email');
        const emailVal = $email.val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email regex

        if (emailVal === '' || !emailRegex.test(emailVal)) {
            $email.closest('.form-group').addClass('has-error');
            isValid = false;
        }

        if (isValid) {
            // Success Logic
            alert('Form validated successfully! Ready to submit to backend.');
            
            /*
                // handle success
            */
            
            closeModal('#modalSecondary');
            // Reset form
            this.reset();
        }
    });

});
